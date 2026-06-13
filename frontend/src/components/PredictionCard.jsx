


function PredictionCard({ price }) {
    return (
        <div className="prediction-table-container">

            <h2 className="table-title">
                 House Price Prediction Result
            </h2>

            <table className="prediction-table">

                <thead>
                    <tr>
                        <th>Field</th>
                        <th>Value</th>
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td>Estimated Price</td>
                        <td>
                            <strong>
                                RWF {Number(price).toLocaleString()}
                            </strong>
                        </td>
                    </tr>

                    <tr>
                        <td>Currency</td>
                        <td>Rwandan Franc (RWF)</td>
                    </tr>

                    <tr>
                        <td>Prediction Method</td>
                        <td>Random Forest Regression</td>
                    </tr>

                    <tr>
                        <td>Status</td>
                        <td className="success">
                            Successfully Predicted
                        </td>
                    </tr>

                </tbody>

            </table>

        </div>
    );
}

export default PredictionCard;