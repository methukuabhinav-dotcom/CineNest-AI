#!/usr/bin/env python3
"""
Script to update a user to premium status
Usage: python update_user_premium.py
"""

import os
from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
USERNAME = "Abhi"

try:
    client = MongoClient(MONGO_URI)
    db = client.get_database("ott_database")
    users_collection = db["users"]
    
    # Find the user
    user = users_collection.find_one({"username": USERNAME})
    
    if not user:
        print(f"❌ User '{USERNAME}' not found")
    else:
        # Update user to premium
        result = users_collection.update_one(
            {"username": USERNAME},
            {
                "$set": {
                    "isPremium": True,
                    "subscription_status": "premium",
                    "subscription_tier": "Premium"
                }
            }
        )
        
        if result.modified_count > 0:
            print(f"✅ User '{USERNAME}' has been upgraded to Premium!")
            # Fetch and display updated user
            updated_user = users_collection.find_one({"username": USERNAME})
            print(f"\nUser details:")
            print(f"  Username: {updated_user.get('username')}")
            print(f"  Email: {updated_user.get('email')}")
            print(f"  isPremium: {updated_user.get('isPremium')}")
            print(f"  subscription_status: {updated_user.get('subscription_status')}")
            print(f"  subscription_tier: {updated_user.get('subscription_tier')}")
        else:
            print(f"⚠️ No changes made to user '{USERNAME}'")
    
    client.close()
    
except Exception as e:
    print(f"❌ Error: {e}")
