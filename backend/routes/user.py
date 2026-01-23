from fastapi import APIRouter, HTTPException, Depends
from routes.auth import get_current_user
import database

router = APIRouter()

@router.get("/profile")
async def get_user_profile(current_user: dict = Depends(get_current_user)):
    """Get current user's profile including premium status"""
    if not current_user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    # Fetch the latest user data from database to ensure premium status is current
    user_from_db = database.user_collection.find_one({"email": current_user.get("email")})
    
    if not user_from_db:
        raise HTTPException(status_code=404, detail="User not found")
    
    # Prepare response data
    user_data = {
        "_id": str(user_from_db.get("_id")),
        "username": user_from_db.get("username"),
        "email": user_from_db.get("email"),
        "role": user_from_db.get("role", "user"),
        "isPremium": user_from_db.get("isPremium", False),
        "subscription_status": user_from_db.get("subscription_status", "free"),
        "subscription_tier": user_from_db.get("subscription_tier", "Free"),
        "created_at": str(user_from_db.get("created_at", ""))
    }
    
    return user_data
