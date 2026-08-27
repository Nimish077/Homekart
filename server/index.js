import "dotenv/config";
import app from "./app.js";
import connectDB from "./utils/db.js";


const port = process.env.PORT || 3000;

connectDB()
    .then(() => {
        app.listen(port, () => {
            console.log(`App is listening on http://localhost:${port}`)
        })
    })
    .catch((error) => {
        console.error(error)
        throw error
    }
    )

app.get('/', (req, res) => {
    res.send(`Homepage`)
})
