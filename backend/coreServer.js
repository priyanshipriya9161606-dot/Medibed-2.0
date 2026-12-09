const express = require("express");
const cors = require("cors");

const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {

    res.send("MediBed Backend Running");

});

app.get("/centers", (req, res) => {

    db.query(
        "SELECT * FROM care_centers",
        (err, result) => {

            if (err) {

                console.log(err);
                res.send(err);

            } else {

                res.json(result);

            }

        }
    );

});

app.post("/add-center", (req, res) => {

    const {
        name,
        city,
        beds,
        icu
    } = req.body;

    const sql = `
    INSERT INTO care_centers
    (name, city, beds, icu)
    VALUES (?, ?, ?, ?)
    `;

    db.query(

        sql,

        [name, city, beds, icu],

        (err, result) => {

           if (err) {

    console.log(
        "DATABASE ERROR =>"
    );

    console.log(err);

    return res.status(500)
    .json(err);

} 

            else {

                res.send(
                    "Center Added"
                );

            }

        }

    );

});

app.delete("/delete-center/:id", (req, res) => {

    const id = req.params.id;

    db.query(

        "DELETE FROM care_centers WHERE id = ?",

        [id],

        (err, result) => {

            if(err){

                console.log(err);

                return res.status(500)
                .send(err);

            }

            res.send(
                "Center Deleted"
            );

        }

    );

});

app.put("/update-center/:id", (req, res) => {

    const id = req.params.id;

    const {
        beds,
        icu
    } = req.body;

    db.query(

        `UPDATE care_centers
         SET beds = ?, icu = ?
         WHERE id = ?`,

        [beds, icu, id],

        (err, result) => {

            if(err){

                console.log(err);

                return res.status(500)
                .send(err);

            }

            res.send(
                "Center Updated"
            );

        }

    );

});

app.listen(5000, () => {

    console.log(
        "Server Running On Port 5000"
    );

});