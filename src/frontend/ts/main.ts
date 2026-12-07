
/*function SayHello(){
    let current_value = document.getElementById("textarea_1") as HTMLInputElement;
    let new_value = "Hello world!!!" + "\n" + current_value.value;
    document.getElementById("textarea_1").innerHTML = new_value;
}*/


function Sumar(a:number,b:number):number{
    return a + b;
}

function Restar(a:number,b:number):number{
    return a - b;
}

function Multiplicar(a:number,b:number):number{
    return a * b;
}

function Dividir(a:number,b:number):number{
    if(b == 0){
        alert("No se puede dividir entre cero");
        return 0;
    }
    return a / b;
}

function Operar(a:number,b:number,operacion:any):number{
    switch(operacion){
        case "sumar":
            return Sumar(a,b);
        case "restar":
            return Restar(a,b);
        case "multiplicar":
            return Multiplicar(a,b);
        case "dividir":
            return Dividir(a,b);
        default:
            alert("Operación no válida");
            return 0;
    }
}

/*let resultado:number = 0;
let a:number = 0;
let b:number = 0;
a = 5;
b = 3;
resultado = Operar(a, b, "sumar");
alert(a+"+"+b+" = "+resultado);
resultado = Operar(a, b, "restar");
alert(a+"-"+b+" = "+resultado);
resultado = Operar(a, b, "multiplicar");
alert(a+"*"+b+" = "+resultado);
resultado = Operar(a, b, "dividir");
alert(a+"/"+b+" = "+resultado);*/

let empleado:Empleado = new Empleado("Matias", 30, 12345, 500000);
let cliente:Cliente = new Cliente("Juan", 25, 54321, 1000);
let proveedor:Proveedor = new Proveedor("Pedro", 40, 67890, "Producto A");

function CambiarEstadoDevice(device: Device): void {
    let consulta: XMLHttpRequest = new XMLHttpRequest();
    consulta.onreadystatechange = () => {
        if (consulta.readyState == 4) {
            if (consulta.status == 200) {
                console.log(`Device ID ${device.id} su estado cambió a ${device.state}`);
            } else {
                alert("Error" + consulta.status);
            }
        }
    }
    consulta.open("POST", `http://localhost:8000/devices/${device.id}/state`, true);
    consulta.setRequestHeader("Content-Type", "application/json");
    consulta.send(JSON.stringify(device));
}

function BuscarDevices(devices: Device[]): void {
    let consulta: XMLHttpRequest = new XMLHttpRequest();
    consulta.onreadystatechange = () => {
        if (consulta.readyState == 4) {
            if (consulta.status == 200) {
                let dev_recibidos: Device[] = JSON.parse(consulta.responseText);
                console.log("Devices recibidos correctamente");
                for(let a of dev_recibidos){
                    if(!devices.some(d => d.id === a.id)) {
                        console.log("ID: " + a.id + " - Nombre: " + a.name + " - Descripción: " + a.description + " - Estado: " + (a.state ? "Encendido" : "Apagado") + " - Tipo: " + a.type);
                        CrearTarjetaDevice(a);
                        devices.push(a);
                    }
                    else{
                        console.log("El dispositivo " + a.name + " ya existe en la lista de dispositivos.");
                    }
                }
            } else {
                alert("Error" + consulta.status);
            }
        }
    }

    consulta.open("GET", "http://localhost:8000/devices", true);
    consulta.send();
    console.log("Consulta enviada correctamente");
}

function EliminarDeviceDB(id: number): void {
    let consulta: XMLHttpRequest = new XMLHttpRequest();
    consulta.onreadystatechange = () => {
        if (consulta.readyState == 4) {
            if (consulta.status == 200) {
                console.log(`Device ID ${id} eliminado correctamente de la base de datos`);
            } else {
                alert("Error" + consulta.status);
            }
        }
    }
    consulta.open("DELETE", `http://localhost:8000/devices/${id}/borrar`, true);
    consulta.send();
}

function EliminarDevice(devices:Device[],id: number): void {
    let deviceIndex = -1;
    for (let i = 0; i < devices.length; i++) {
        if (devices[i].id === id) {
            deviceIndex = i;
            console.log(`Device ID ${id} encontrado en la lista de dispositivos`);
            break;
        }
    }

    if (deviceIndex !== -1) {
        devices.splice(deviceIndex, 1);
        let dev_coleccion: HTMLElement = document.getElementById("dev_collection") as HTMLElement;
        let tarjetaBorrar = dev_coleccion.querySelector(`.card[card-id="${id}"]`);
        if (tarjetaBorrar) {
            tarjetaBorrar.remove();
            EliminarDeviceDB(id);
        }
        console.log(`Device ID ${id} eliminado correctamente`);
    } else {
        console.log(`Device ID ${id} no encontrado`);
    }
}

function CrearTarjetaDevice(device: Device): void {
    let dev_coleccion: HTMLElement = document.getElementById("dev_collection") as HTMLElement;
    dev_coleccion.insertAdjacentHTML("beforeend", 
        `<div class="card blue-grey darken-1" card-id="${device.id}">
            <div class="card-content white-text">
                <span class="Device 1">` + device.name + `</span>
                <p>` + device.description + `</p>
            </div>
            <div class="card-action">
                <div class="switch">
                    <label>
                        Off
                        <input type="checkbox" data-id="${device.id}" ${device.state ? "checked" : ""}>
                        <span class="lever"></span>
                        On
                    </label>
                    <style>
                        .switch {margin-top: 10px;margin-bottom: 10px;}
                    </style>
                </div>
                <div>
                <input type="button" value="editar" class="btn small yellow darken-2 btn editar" data-id="${device.id}")">
                </div>
                <style>
                    .btn.eliminar {margin-top: 10px;margin-bottom: 10px;}
                </style>
                <div>
                    <input type="button" value="borrar" class="btn small red btn eliminar" data-id="${device.id}")">
                </div>
                <style>
                    .btn.eliminar {margin-top: 10px;margin-bottom: 10px;}
                </style>
            </div>
        </div>`);
}

function EditarDeviceDB(device: Device): void {
    let consulta: XMLHttpRequest = new XMLHttpRequest();
    consulta.onreadystatechange = () => {
        if (consulta.readyState == 4) {
            if (consulta.status == 200) {
                console.log(`Device ID ${device.id} editado correctamente en la base de datos`);
            } else {
                alert("Error" + consulta.status);
            }
        }
    }
    consulta.open("PUT", `http://localhost:8000/devices/${device.id}/editar`, true);
    consulta.setRequestHeader("Content-Type", "application/json");
    consulta.send(JSON.stringify(device));
}

function AgregarDeviceDB(device: Device,devices: Device[]): void {
    let consulta: XMLHttpRequest = new XMLHttpRequest();
    consulta.onreadystatechange = () => {
        if (consulta.readyState == 4) {
            if (consulta.status == 200) {
                let nuevoDevice: Device = JSON.parse(consulta.responseText);
                devices.push(nuevoDevice);
                console.log("Device agregado correctamente:"+nuevoDevice.name);
                CrearTarjetaDevice(nuevoDevice);
            } else {
                alert("Error" + consulta.status);
            }
        }
    }
    consulta.open("POST", "http://localhost:8000/devices", true);
    consulta.setRequestHeader("Content-Type", "application/json");
    consulta.send(JSON.stringify(device));
}

declare const M: any

class MainListener implements EventListenerObject {
    private devices: Device[] = [];

    public init() {
        BuscarDevices(this.devices);
    }

    public getDevices(): Device[] {
        return this.devices;
    }

    handleEvent(event: Event): void {
        let target : HTMLInputElement = <HTMLInputElement>event.target;
        if (event) {
            console.log(`Evento ${event.type} capturado correctamente`);
        }

        if(event.type === "click" && target.classList.contains("eliminar")) {
            const deviceId = parseInt(target.getAttribute("data-id") || "0");
            EliminarDevice(this.devices, deviceId);
        }

        if (event.type === "click" && event.target === document.getElementById("boton_modal_agregar_dispositivo")) {
            var nombre_disp = (document.getElementById("modal_nombre_disp") as HTMLInputElement).value;
            var ubicacion_disp = (document.getElementById("modal_ubicacion_disp") as HTMLInputElement).value;
            var modal_instance = M.Modal.getInstance(document.getElementById("modal_agregar_dispositivo"));

            let newDevice: Device = {
                id: this.devices.length + 1,
                name: nombre_disp,
                description: ubicacion_disp,
                state: false,
                type: 1 // Asignar un tipo por defecto, puedes cambiarlo según tus necesidades
            };

            this.devices.push(newDevice);
            AgregarDeviceDB(newDevice, this.devices);
            console.log("Crear tarjeta de dispositivo capturado correctamente");
            modal_instance.close();
        }

        if (event.type === "click" && event.target === document.getElementById("boton_modal_cancelar")) {
            console.log("Cancelar agregado de dispositivo capturado correctamente");
            var modal_instance = M.Modal.getInstance(document.getElementById("modal_agregar_dispositivo"));
            modal_instance.close(); // Cierra el modal al hacer clic en cancelar
        }

        if (target && target.tagName === "INPUT" && target.type === "checkbox") {
            const deviceId = parseInt(target.getAttribute("data-id") || "0");
            const device = this.devices.find(d => d.id === deviceId);
            if (device) {
                device.state = target.checked;
                CambiarEstadoDevice(device);
                console.log(`Device ID ${device.id} su estado cambió a ${target.checked}`);
            }
        }

        if (event.type === "click" && event.target === document.getElementById("boton_modal_cancelar")) {
            console.log("Cancelar agregado de dispositivo capturado correctamente");
            var modal_instance = M.Modal.getInstance(document.getElementById("modal_agregar_dispositivo"));
            modal_instance.close(); // Cierra el modal al hacer clic en cancelar
        }
    }
}

window.addEventListener("load", () => {
    let boton_agregar = document.getElementById("boton_agregar");
    var elems = document.getElementById("modal_agregar_dispositivo");
    var boton_modal_agregar_dispositivo = document.getElementById("boton_modal_agregar_dispositivo");
    var boton_modal_cancelar = document.getElementById("boton_modal_cancelar");
    var modal_instance = M.Modal.init(elems, null);
    let dev_collection = document.getElementById("dev_collection") as HTMLElement;

    let mainListener = new MainListener();

    if (boton_agregar) {
        boton_agregar.addEventListener("click", mainListener);
    }

    if (boton_modal_agregar_dispositivo) {
        boton_modal_agregar_dispositivo.addEventListener("click", mainListener);
    }
    
    if(boton_modal_cancelar) {
        boton_modal_cancelar.addEventListener("click", mainListener);
    }

    dev_collection.addEventListener("change", mainListener);
    dev_collection.addEventListener("click", mainListener);

    mainListener.init();
});