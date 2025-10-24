import express from "express";
import axios from "axios";
import ejs from "ejs";

const app = express();
const port = 3000;

app.use(express.static("public"));
app.set("view engine", "ejs");

app.get("/", async (req, res) => {
    try {
        const response = await axios.get("https://www.thecocktaildb.com/api/json/v1/1/random.php");
        const drink = response.data.drinks[0];
        res.render("index.ejs", {drink});
    } catch(error) {
        console.error(error);
        res.send('Something went wrong');
    }
});

app.listen(port, () => {
    console.log(`Server is running on ${port}.`);
});

