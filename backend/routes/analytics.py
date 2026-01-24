import pandas as pd
import os
from fastapi import APIRouter, Query
from typing import Optional
import database

router = APIRouter()

# Load the dataset
CSV_PATH = os.path.join(os.path.dirname(__file__), "..", "..", "dataset", "final_df_cleaned.csv")
df = pd.read_csv(CSV_PATH)

@router.get('/platform-distribution')
def get_platform_distribution():
    platforms = ["Netflix", "Hulu", "Prime Video", "Disney+"]
    stats = []
    for platform in platforms:
        count = int(df[df[platform] == 1].shape[0])
        stats.append({"name": platform, "value": count})
    return stats

@router.get('/year-distribution')
def get_year_distribution(platform: Optional[str] = Query(None)):
    filtered_df = df
    if platform and platform in ["Netflix", "Hulu", "Prime Video", "Disney+"]:
        filtered_df = df[df[platform] == 1]
    
    year_stats = filtered_df.groupby('Year').size().reset_index(name='count')
    # Sort by year and take the last 30 years for clarity if too many
    year_stats = year_stats.sort_values('Year').tail(30)
    
    result = []
    for _, row in year_stats.iterrows():
        result.append({"year": int(row['Year']), "count": int(row['count'])})
    return result

@router.get('/genre-popularity')
def get_genre_popularity():
    # Split genres and explode to count correctly
    genre_df = df.copy()
    genre_df['Genres'] = genre_df['Genres'].fillna('Unknown').str.split(',')
    genre_exploded = genre_df.explode('Genres')
    
    # Get top 10 genres by count
    top_genres = genre_exploded['Genres'].value_counts().head(10).index.tolist()
    
    # Calculate avg IMDb for these top genres
    genre_stats = genre_exploded[genre_exploded['Genres'].isin(top_genres)].groupby('Genres').agg({
        'IMDb': 'mean',
        'Title': 'count'
    }).reset_index()
    
    genre_stats.columns = ['genre', 'avg_imdb', 'count']
    genre_stats = genre_stats.sort_values('count', ascending=False)
    
    result = []
    for _, row in genre_stats.iterrows():
        result.append({
            "genre": row['genre'],
            "avg_imdb": round(float(row['avg_imdb']), 2),
            "count": int(row['count'])
        })
    return result

@router.get('/filters')
def get_filter_options():
    years = sorted(df['Year'].unique().tolist(), reverse=True)
    platforms = ["Netflix", "Hulu", "Prime Video", "Disney+"]
    return {
        "years": [int(y) for y in years],
        "platforms": platforms
    }

@router.get('/platform-count') # Keep for backward compatibility if needed, but updated
def platform_count():
    platforms = ["Netflix", "Hulu", "Prime Video", "Disney+"]
    results = []
    for p in platforms:
        count = int(df[df[p] == 1].shape[0])
        results.append({"_id": p, "count": count})
    return {"platform_distribution": results}

@router.get('/revenue')
def get_revenue_analytics():
    """
    Get revenue analytics from real user data
    """
    user_collection = database.user_collection
    
    if user_collection is None:
        return get_mock_revenue_data()
    
    # Get all users
    all_users = list(user_collection.find({}, {
        'subscription_tier': 1,
        'isPremium': 1,
        'created_at': 1
    }))
    
    if not all_users:
        return get_mock_revenue_data()
    
    # Count premium users
    premium_members = 0
    yearly_plan_members = 0
    
    for user in all_users:
        if user.get('subscription_tier') == 'Premium' or user.get('isPremium'):
            premium_members += 1
            yearly_plan_members += 1
    
    # Pricing
    yearly_price = 99.99
    total_premium_revenue = premium_members * yearly_price
    yearly_revenue = yearly_plan_members * yearly_price
    
    # Calculate new vs repeated users (30-day threshold)
    from datetime import datetime, timedelta
    total_users = len(all_users)
    cutoff_date = datetime.now() - timedelta(days=30)
    
    new_users_count = 0
    for user in all_users:
        try:
            created_at = user.get('created_at', '')
            if isinstance(created_at, str):
                user_date = datetime.fromisoformat(created_at.replace('Z', '+00:00'))
            else:
                user_date = created_at
            if user_date > cutoff_date:
                new_users_count += 1
        except:
            pass
    
    repeated_users_count = total_users - new_users_count
    repeated_percentage = round((repeated_users_count / total_users * 100), 1) if total_users > 0 else 0
    new_percentage = round((new_users_count / total_users * 100), 1) if total_users > 0 else 0
    
    # Mock monthly/yearly breakdown for chart
    monthly_chart = [
        {'month': 'Jan', 'revenue': int(total_premium_revenue * 0.08)},
        {'month': 'Feb', 'revenue': int(total_premium_revenue * 0.09)},
        {'month': 'Mar', 'revenue': int(total_premium_revenue * 0.08)},
        {'month': 'Apr', 'revenue': int(total_premium_revenue * 0.1)},
        {'month': 'May', 'revenue': int(total_premium_revenue * 0.1)},
        {'month': 'Jun', 'revenue': int(total_premium_revenue * 0.11)},
        {'month': 'Jul', 'revenue': int(total_premium_revenue * 0.11)},
        {'month': 'Aug', 'revenue': int(total_premium_revenue * 0.12)},
    ]
    
    yearly_chart = [
        {'year': '2023', 'revenue': int(total_premium_revenue * 0.2)},
        {'year': '2024', 'revenue': int(total_premium_revenue * 0.45)},
        {'year': '2025', 'revenue': int(total_premium_revenue)},
    ]
    
    plan_distribution = [
        {'name': 'Premium Members', 'value': premium_members, 'color': '#10b981'}
    ]
    
    return {
        'totalRevenue': round(total_premium_revenue, 2),
        'premiumRevenue': round(total_premium_revenue, 2),
        'repeatedUsersPercentage': repeated_percentage,
        'newUsersPercentage': new_percentage,
        'yearlyPlanMembers': yearly_plan_members,
        'monthlyPlanMembers': 0,
        'monthlyRevenue': 0,
        'yearlyRevenue': round(yearly_revenue, 2),
        'monthlyRevenueChart': monthly_chart,
        'yearlyRevenueChart': yearly_chart,
        'planDistribution': plan_distribution
    }
def get_mock_revenue_data():
    """
    Mock revenue data when database is unavailable
    """
    return {
        'totalRevenue': 145200,
        'premiumRevenue': 145200,
        'repeatedUsersPercentage': 62.5,
        'newUsersPercentage': 37.5,
        'yearlyPlanMembers': 345,
        'monthlyPlanMembers': 628,
        'monthlyRevenue': 23450,
        'yearlyRevenue': 121750,
        'monthlyRevenueChart': [
            {'month': 'Jan', 'revenue': 18500},
            {'month': 'Feb', 'revenue': 21200},
            {'month': 'Mar', 'revenue': 19800},
            {'month': 'Apr', 'revenue': 23450},
            {'month': 'May', 'revenue': 22100},
            {'month': 'Jun', 'revenue': 25600},
            {'month': 'Jul', 'revenue': 24300},
            {'month': 'Aug', 'revenue': 26100},
        ],
        'yearlyRevenueChart': [
            {'year': '2023', 'revenue': 42300},
            {'year': '2024', 'revenue': 79200},
            {'year': '2025', 'revenue': 145200},
        ],
        'planDistribution': [
            {'name': 'Monthly Plan', 'value': 628, 'color': '#3b82f6'},
            {'name': 'Yearly Plan', 'value': 345, 'color': '#10b981'}
        ]
    }

@router.get('/premium-users')
def get_premium_users(
    page: int = Query(1),
    limit: int = Query(10),
    tier: str = Query('Premium', description="Subscription tier: Premium, Basic, or Standard")
):
    """
    Get paginated list of premium users from MongoDB
    """
    print(f"\n===  PREMIUM USERS ENDPOINT CALLED: page={page}, limit={limit}, tier={tier} ===")
    user_collection = database.user_collection
    if user_collection is None:
        print("ERROR: No user collection!")
        return {'users': [], 'total': 0, 'page': page, 'limit': limit, 'totalPages': 0}
    valid_tiers = ['Premium', 'Basic', 'Standard']
    if tier not in valid_tiers:
        print(f"Invalid tier '{tier}' requested, defaulting to 'Premium'")
        tier = 'Premium'
    user_query = {'subscription_tier': tier}
    skip = (page - 1) * limit
    total = user_collection.count_documents(user_query)
    users = list(user_collection.find(user_query, {
        '_id': 1,
        'username': 1,
        'email': 1,
        'subscription_tier': 1,
        'account_status': 1,
        'created_at': 1
    }).skip(skip).limit(limit).sort('created_at', -1))
    formatted_users = []
    for user in users:
        formatted_users.append({
            '_id': str(user['_id']),
            'username': user.get('username', 'N/A'),
            'email': user.get('email', 'N/A'),
            'subscription_plan': user.get('subscription_tier', tier),
            'account_status': user.get('account_status', 'Active'),
            'created_at': str(user.get('created_at', ''))
        })
    print(f"FOUND {len(formatted_users)} {tier.upper()} USERS FROM REAL DATA")
    return {
        'users': formatted_users,
        'total': total,
        'page': page,
        'limit': limit,
        'totalPages': (total + limit - 1) // limit
    }

def get_mock_premium_users(page: int, limit: int):
    """
    Mock premium users data for development/testing
    """
    mock_users = [
        {'_id': '1', 'username': 'john_cinema', 'email': 'john@example.com', 'subscription_plan': 'Yearly', 'created_at': '2025-01-15'},
        {'_id': '2', 'username': 'sarah_movies', 'email': 'sarah@example.com', 'subscription_plan': 'Monthly', 'created_at': '2025-01-18'},
        {'_id': '3', 'username': 'alex_film', 'email': 'alex@example.com', 'subscription_plan': 'Yearly', 'created_at': '2024-12-20'},
        {'_id': '4', 'username': 'emma_watch', 'email': 'emma@example.com', 'subscription_plan': 'Monthly', 'created_at': '2025-01-10'},
        {'_id': '5', 'username': 'mike_series', 'email': 'mike@example.com', 'subscription_plan': 'Yearly', 'created_at': '2024-11-30'},
        {'_id': '6', 'username': 'lisa_ott', 'email': 'lisa@example.com', 'subscription_plan': 'Monthly', 'created_at': '2025-01-05'},
        {'_id': '7', 'username': 'david_stream', 'email': 'david@example.com', 'subscription_plan': 'Yearly', 'created_at': '2024-10-15'},
        {'_id': '8', 'username': 'nina_watch', 'email': 'nina@example.com', 'subscription_plan': 'Monthly', 'created_at': '2025-01-20'},
        {'_id': '9', 'username': 'chris_films', 'email': 'chris@example.com', 'subscription_plan': 'Yearly', 'created_at': '2024-09-22'},
        {'_id': '10', 'username': 'jessica_movies', 'email': 'jessica@example.com', 'subscription_plan': 'Monthly', 'created_at': '2025-01-12'},
        {'_id': '11', 'username': 'robert_cinema', 'email': 'robert@example.com', 'subscription_plan': 'Yearly', 'created_at': '2024-08-10'},
        {'_id': '12', 'username': 'sophia_watch', 'email': 'sophia@example.com', 'subscription_plan': 'Monthly', 'created_at': '2025-01-22'},
    ]
    
    skip = (page - 1) * limit
    paged_users = mock_users[skip:skip + limit]
    
    return {
        'users': paged_users,
        'total': len(mock_users),
        'page': page,
        'limit': limit,
        'totalPages': (len(mock_users) + limit - 1) // limit
    }
