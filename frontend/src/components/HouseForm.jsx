import { useState } from "react";
import axios from "axios";
import PredictionCard from "./PredictionCard";

function HouseForm() {

    const [price, setPrice] = useState(null);

    const [form, setForm] = useState({
        Area: "",
        Bedrooms: "",
        Bathrooms: "",
        Floors: "",
        YearBuilt: "",
        Location: "Downtown",
        Condition: "Excellent",
        Garage: "Yes"
    });

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    const predict = async () => {

        try {

            const res = await axios.post(
                "http://127.0.0.1:5000/predict",
                form
            );

            setPrice(res.data.predicted_price);

        } catch (err) {

            console.log(err);

        }

    };

    return (

        <div className="max-w-xl mx-auto p-10">

            <h1 className="text-3xl font-bold mb-5">
                House Price Prediction
            </h1>

            <input
                name="Area"
                placeholder="Area"
                onChange={handleChange}
                className="border p-2 w-full mb-2"
            />

            <input
                name="Bedrooms"
                placeholder="Bedrooms"
                onChange={handleChange}
                className="border p-2 w-full mb-2"
            />

            <input
                name="Bathrooms"
                placeholder="Bathrooms"
                onChange={handleChange}
                className="border p-2 w-full mb-2"
            />

            <input
                name="Floors"
                placeholder="Floors"
                onChange={handleChange}
                className="border p-2 w-full mb-2"
            />

            <input
                name="YearBuilt"
                placeholder="Year Built"
                onChange={handleChange}
                className="border p-2 w-full mb-2"
            />

            <select
                name="Location"
                onChange={handleChange}
                className="border p-2 w-full mb-2"
            >

                <option>Downtown</option>
                <option>Urban</option>
                <option>Suburban</option>
                <option>Rural</option>

            </select>

            <select
                name="Condition"
                onChange={handleChange}
                className="border p-2 w-full mb-2"
            >

                <option>Excellent</option>
                <option>Good</option>
                <option>Fair</option>
                <option>Poor</option>

            </select>

            <select
                name="Garage"
                onChange={handleChange}
                className="border p-2 w-full mb-2"
            >

                <option>Yes</option>
                <option>No</option>

            </select>

            <button
                onClick={predict}
                className="bg-blue-600 text-white p-3 rounded w-full"
            >
                Predict Price
            </button>

            {price && <PredictionCard price={price} />}

        </div>

    );

}

export default HouseForm;