//=======[ Settings, Imports & Data ]==========================================

var PORT    = 3000;

var express = require('express');
var app     = express();
var utils   = require('./mysql-connector');

// to parse application/json
app.use(express.json()); 
// to serve static files
app.use(express.static('/home/node/app/static/'));

//=======[ Main module code ]==================================================

app.get('/devices/', function(req, res, next) {
    utils.query('SELECT * FROM Devices',[],function(err,result,next){
        if(err){
            console.log("Entró al error");
            console.log(err);
            res.status(500).send("Error al encontrar devices");
        }
        else{
            console.log("Encontró devices");
            res.status(200).send(JSON.stringify(result));
        }
    })
});

app.delete('/devices/:id/borrar', function(req, res, next) {
    console.log("Entro al delete");
    utils.query('DELETE FROM Devices WHERE id=?',[req.params.id],function(err,result,next){
        if(err){
            console.log("Entró al error");
            console.log(err);
            res.status(500).send("Error al borrar device");
        }
        else{
            console.log("No hubo error al borrar device");
            res.status(200).send(`Device ${req.params.id} borrado correctamente`);
        }
    });
});

app.post('/devices/:id/state', function(req, res, next) {
    console.log("Entro al post");
    let state = parseInt(req.body.state);
    if (!Number.isInteger(state) || state < 0 || state > 100) {
        return res.status(400).send('state debe ser un entero entre 0 y 100');
    }
    utils.query('UPDATE Devices SET state=? WHERE id=?',[state,req.params.id],function(err,result,next){
        if(err){
            console.log("Entró al error");
            console.log(err);
            res.status(500).send("Error al encontrar device");
        }
        else{
            console.log("Entró al error null");
            res.status(200).send(`Estado de ${req.params.id} cambió a ${state}`);
        }
    });
});

app.post('/devices/', function(req, res, next) {
    console.log("Entro al post");
    utils.query('INSERT INTO Devices (name, description, state, type) VALUES (?,?,?,?)',[req.body.name,req.body.description,req.body.state,req.body.type],function(err,result,next){
        if(err){
            console.log("Entró al error");
            console.log(err);
            res.status(500).send("Error al crear device");
        }
        else{
            console.log("Sin errores al crear device");
            //res.send(`Device ${req.body.name} creado correctamente`).status(200);
            res.status(200).send(({
                id: result.insertId,
                name: req.body.name,
                description: req.body.description,
                state: req.body.state,
                type: req.body.type
            }));
        }
    });
});

app.put('/devices/:id/editar', function(req, res, next) {
    console.log("Entro al put");
    utils.query('UPDATE Devices SET name=?, description=?, state=?, type=? WHERE id=?',[req.body.name,req.body.description,req.body.state,req.body.type,req.params.id],function(err,result,next){
        if(err){
            console.log("Entró al error");
            console.log(err);
            res.status(500).send("Error al editar device");
        }
        else{
            if(result.affectedRows == 0){
                res.status(404).send(`Device ${req.params.id} no encontrado`);
            }
            else{
                console.log("Sin errores al editar device");
                res.status(200).json({id: req.params.id, name: req.body.name, description: req.body.description});
            }
        }
    });
});

app.listen(PORT, function(req, res) {
    console.log("NodeJS API running correctly");
});

//=======[ End of file ]=======================================================
