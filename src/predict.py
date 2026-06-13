import pandas as pd
import joblib

pipeline = joblib.load("models/house_price_model.pkl")

area = float(input("Area: "))
bedrooms = int(input("Bedrooms: "))
bathrooms = int(input("Bathrooms: "))
floors = int(input("Floors: "))
year = int(input("Year Built: "))
location = input("Location: ")
condition = input("Condition: ")
garage = input("Garage (Yes/No): ")

sample = pd.DataFrame({
    "Area": [area],
    "Bedrooms": [bedrooms],
    "Bathrooms": [bathrooms],
    "Floors": [floors],
    "YearBuilt": [year],
    "Location": [location],
    "Condition": [condition],
    "Garage": [garage]
})

# prediction = pipeline.predict(sample)

# print()
# print("Estimated House Price:")
# print(f"${prediction[0]:,.2f}")

prediction = pipeline.predict(sample)[0]

USD_TO_RWF = 1450

prediction_rwf = prediction * USD_TO_RWF

print(f"Estimated Price: RWF {prediction_rwf:,.0f}")