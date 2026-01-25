from fastapi import APIRouter, HTTPException, Depends, Request
import stripe
import os
from dotenv import load_dotenv
import database
from pydantic import BaseModel
from typing import Optional

load_dotenv()

router = APIRouter()

stripe.api_key = os.getenv("STRIPE_SECRET_KEY")
FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:3000")

class CheckoutRequest(BaseModel):
    # plan: "Basic" or "Premium"
    plan: str
    email: str

@router.post("/create-checkout-session")
async def create_checkout_session(request: CheckoutRequest):
    try:
        # Define prices (You can move these to a config or DB)
        prices = {
            "Basic": 999,      # $9.99
            "Premium": 1999    # $19.99
        }
        
        if request.plan not in prices:
            raise HTTPException(status_code=400, detail="Invalid plan selected")

        checkout_session = stripe.checkout.Session.create(
            payment_method_types=['card'],
            line_items=[{
                'price_data': {
                    'currency': 'usd',
                    'product_data': {
                        'name': f"{request.plan} Plan",
                    },
                    'unit_amount': prices[request.plan],
                },
                'quantity': 1,
            }],
            mode='payment',
            success_url=f"{FRONTEND_URL}/payment-success?session_id={{CHECKOUT_SESSION_ID}}",
            cancel_url=f"{FRONTEND_URL}/pricing",
            customer_email=request.email,
            metadata={
                "plan": request.plan,
                "email": request.email
            }
        )
        return {"url": checkout_session.url}
    except Exception as e:
        print(f"Error creating checkout session: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/verify-payment")
async def verify_payment(session_id: str):
    try:
        session = stripe.checkout.Session.retrieve(session_id)
        
        if session.payment_status == 'paid':
            email = session.customer_email
            # You can also use metadata if customer_email is missing for some reason
            if not email and session.metadata:
                email = session.metadata.get("email")

            if email:
                if database.user_collection is None:
                     raise HTTPException(status_code=500, detail="Database not connected")

                user = database.user_collection.find_one({"email": email})
                if user:
                    # Upgrade user to Premium (or Basic)
                    # Based on metadata or amount
                    plan = session.metadata.get("plan", "Premium") # Default to Premium if unknown, but we set it
                    
                    update_data = {
                        "isPremium": True if plan == "Premium" else False, # Basic might not be premium? Or both are paid? 
                        # User requirement: "whenever the user successfully buys the premium that user should become as the premium user"
                        # I'll set isPremium=True for both for now, or checking plan.
                        "subscription_tier": plan,
                        "subscription_status": "active"
                    }
                    
                    if plan == "Premium":
                        update_data["isPremium"] = True
                    
                    database.user_collection.update_one(
                        {"email": email},
                        {"$set": update_data}
                    )
                    return {"status": "success", "message": "Payment verified and user updated", "plan": plan}
                else:
                    return {"status": "error", "message": "User not found"}
            else:
                 return {"status": "error", "message": "No email found in session"}
        else:
            return {"status": "pending", "message": "Payment not completed"}
            
    except Exception as e:
        print(f"Error verifying payment: {e}")
        raise HTTPException(status_code=500, detail=str(e))
