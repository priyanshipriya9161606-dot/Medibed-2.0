const mysql = require("mysql2");

const connection = mysql.createConnection({

    host: "localhost",

    user: "root",

    password: "",

    database: "smart_health_grid",

    port: 3307

});

connection.connect((err)=>{

    if(err){

        console.log(
            "Database Connection Failed"
        );

        return;
    }

    console.log(
        "Database Connected Successfully"
    );

});

module.exports = connection;