import ee
import pandas as pd
from datetime import datetime, timedelta
import json

# Initialize (run `earthengine authenticate` first once)
# ee.Authenticate()
ee.Initialize()

def get_school_climate_data(lat: float, lon: float, days_back: int = 30):
    """
    Extract NDVI, LST, precipitation for school location using Google Earth Engine
    """
    point = ee.Geometry.Point([lon, lat])
    end_date = datetime.now()
    start_date = end_date - timedelta(days=days_back)
    
    # NDVI (Vegetation Health - MODIS)
    ndvi_collection = ee.ImageCollection('MODIS/061/MOD13Q1') \
        .filterDate(start_date.strftime('%Y-%m-%d'), end_date.strftime('%Y-%m-%d')) \
        .filterBounds(point) \
        .select('NDVI')
    ndvi_mean = ndvi_collection.mean().reduceRegion(
        reducer=ee.Reducer.mean(),
        geometry=point,
        scale=250
    )
    
    # Land Surface Temperature (MODIS)
    lst_collection = ee.ImageCollection('MODIS/061/MOD11A2') \
        .filterDate(start_date.strftime('%Y-%m-%d'), end_date.strftime('%Y-%m-%d')) \
        .filterBounds(point) \
        .select('LST_Day_1km')
    lst_mean = lst_collection.mean().reduceRegion(
        reducer=ee.Reducer.mean(),
        geometry=point,
        scale=1000
    )
    
    # CHIRPS Precipitation
    chirps = ee.ImageCollection('UCSB/CHG/CHIRPS/DAILY') \
        .filterDate(start_date.strftime('%Y-%m-%d'), end_date.strftime('%Y-%m-%d')) \
        .filterBounds(point) \
        .select('precipitation') \
        .sum()
    precip_total = chirps.reduceRegion(
        reducer=ee.Reducer.mean(),
        geometry=point,
        scale=5000
    )
    
    try:
        ndvi_val = ndvi_mean.get('NDVI').getInfo()
        lst_val = lst_mean.get('LST_Day_1km').getInfo()
        precip_val = precip_total.get('precipitation').getInfo()
        
        return {
            "ndvi": (ndvi_val / 10000) if ndvi_val else None,  # MODIS scale factor
            "lst_celsius": (lst_val / 10) if lst_val else None,  # LST scaling
            "precip_mm": precip_val if precip_val else None,
            "anomaly_flags": {
                "vegetation_stress": ndvi_val < 0.4 if ndvi_val else False,
                "heat_anomaly": lst_val > 320 if lst_val else False  # ~47C
            },
            "timestamp": datetime.now().isoformat(),
            "school_coords": [lat, lon]
        }
    except Exception as e:
        return {"error": str(e), "message": "GEE auth or network issue - check earthengine authenticate"}

def batch_process_schools(schools: list):
    """Process multiple schools"""
    results = []
    for school in schools:
        data = get_school_climate_data(school['lat'], school['lon'])
        data['school_id'] = school['id']
        results.append(data)
    return pd.DataFrame(results)

# Test with sample school
if __name__ == "__main__":
    sample_school = {"lat": -18.20, "lon": 31.50}  # Marondera
    result = get_school_climate_data(**sample_school)
    print(json.dumps(result, indent=2))
