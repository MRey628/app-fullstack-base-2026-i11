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
    /*devices = [
        { 
            'id': 1, 
            'name': 'Lampara 1', 
            'description': 'Luz living', 
            'state': 0, 
            'type': 1, 
        },
        { 
            'id': 2, 
            'name': 'Ventilador 1', 
            'description': 'Ventilador Habitacion', 
            'state': 1, 
            'type': 2, 
        },
    ]*/
    //res.send(JSON.stringify(devices)).status(200);
    utils.query('SELECT * FROM Devices',[],function(err,result,next){
        if(err){
            console.log("Entró al error");
            console.log(err);
            res.send("Error al encontrar devices").status(500);
        }
        else{
            console.log("Encontró devices");
            res.send(JSON.stringify(result)).status(200);
        }
    })
});

app.delete('/devices/:id/borrar', function(req, res, next) {
    console.log("Entro al delete");
    utils.query('DELETE FROM Devices WHERE id=?',[req.params.id],function(err,result,next){
        if(err){
            console.log("Entró al error");
            console.log(err);
            res.send("Error al borrar device").status(500);
        }
        else{
            console.log("No hubo error al borrar device");
            res.send(`Device ${req.params.id} borrado correctamente`).status(200);
        }
    });
});

app.post('/devices/:id/state', function(req, res, next) {
    console.log("Entro al post");
    utils.query('UPDATE Devices SET state=? WHERE id=?',[req.body.state,req.params.id],function(err,result,next){
        if(err){
            console.log("Entró al error");
            console.log(err);
            res.send("Error al encontrar device").status(500);
        }
        else{
            console.log("Entró al error null");
            res.send(`Estado de ${req.params.name} cambió a ${req.params.id}`).status(200);
        }
    });
});

app.post('/devices/', function(req, res, next) {
    console.log("Entro al post");
    utils.query('INSERT INTO Devices (name, description, state, type) VALUES (?,?,?,?)',[req.body.name,req.body.description,req.body.state,req.body.type],function(err,result,next){
        if(err){
            console.log("Entró al error");
            console.log(err);
            res.send("Error al crear device").status(500);
        }
        else{
            console.log("Sin errores al crear device");
            //res.send(`Device ${req.body.name} creado correctamente`).status(200);
            res.send(({
                id: result.insertId,
                name: req.body.name,
                description: req.body.description,
                state: req.body.state,
                type: req.body.type
            })).status(200);
        }
    });
});

app.put('/devices/:id/editar', function(req, res, next) {
    console.log("Entro al put");
    utils.query('UPDATE Devices SET name=?, description=?, state=?, type=? WHERE id=?',[req.body.name,req.body.description,req.body.state,req.body.type,req.params.id],function(err,result,next){
        if(err){
            console.log("Entró al error");
            console.log(err);
            res.send("Error al editar device").status(500);
        }
        else{
            if(result.affectedRows == 0){
                res.send(`Device ${req.params.id} no encontrado`).status(404);
            }
            else{
                console.log("Sin errores al editar device");
                res.json({id: req.params.id, name: req.body.name, description: req.body.description}).status(200);
            }
        }
    });
});

app.listen(PORT, function(req, res) {
    console.log("NodeJS API running correctly");
});

//=======[ End of file ]=======================================================
