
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

function GenerarSelectorTarjeta(device: Device): string {
    if (device.type === 1) {
        return `<div class="range-field" style="height: 20px;align-items: center;display: flex;">
                    <input type="range" min="0" max="10" value="${device.state}" data-id="${device.id}">
                </div>`;
    }
    return `<div class="switch">
                <label>
                    Off
                    <input type="checkbox" data-id="${device.id}" ${device.state ? "checked" : ""}>
                    <span class="lever"></span>
                    On
                </label>
            </div>`;
}

function CrearTarjetaDevice(device: Device): void {
    let dev_coleccion: HTMLElement = document.getElementById("dev_collection") as HTMLElement;
    dev_coleccion.insertAdjacentHTML("beforeend",
        `<div class="card blue-grey darken-1" card-id="${device.id}" style="margin: 10px;">
            <div class="card-content white-text">
                <span class="Device 1">` + device.name + `</span>
                <p>` + device.description + `</p>
            </div>
            <div class="control-estado" style="align-items: center;display: flex;justify-content: space-around;margin-bottom: 10px;">
                ${GenerarSelectorTarjeta(device)}
            </div>
            <div class="card-action">
                <div class="acciones-device" style="align-items: center;display: flex;justify-content: space-between;">
                    <input type="button" value="editar" id="btn_editar_${device.id}" class="btn-small yellow darken-2 editar" data-id="${device.id}">
                    <input type="button" value="borrar" class="btn-small red eliminar" data-id="${device.id}">
                </div>
            </div>
        </div>`);
}

function EditarDeviceDB(devices: Device[], device: Device): void {
    let consulta: XMLHttpRequest = new XMLHttpRequest();
    consulta.onreadystatechange = () => {
        if (consulta.readyState == 4) {
            if (consulta.status == 200) {
                //Encuentra el dispositivo a editar
                let deviceEditado = devices.find(d => d.id === device.id);
                if(deviceEditado) {
                    deviceEditado.name = device.name;
                    deviceEditado.description = device.description;
                    deviceEditado.state = device.state;
                    deviceEditado.type = device.type;
                }
                //Encuentra la tarjeta del dispositivo a editar y actualiza su contenido
                let tarjetaEditar = document.querySelector(`.card[card-id="${device.id}"]`);
                if(tarjetaEditar) {
                    tarjetaEditar.querySelector(".Device")!.textContent = device.name;
                    tarjetaEditar.querySelector("p")!.textContent = device.description;
                    tarjetaEditar.querySelector(".control-estado")!.innerHTML = GenerarSelectorTarjeta(device);
                }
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
    private idEditando: number | null = null; // Variable para almacenar el ID del dispositivo que se está editando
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
            var type_disp = (document.getElementById("modal_tipo_disp") as HTMLSelectElement).value; // Asignar un tipo por defecto, puedes cambiarlo según tus necesidades

            let newDevice: Device = {
                id: this.devices.length + 1,
                name: nombre_disp,
                description: ubicacion_disp,
                state: 0,
                type: parseInt(type_disp) // Asignar un tipo por defecto, puedes cambiarlo según tus necesidades
            };

            this.devices.push(newDevice);
            AgregarDeviceDB(newDevice, this.devices);
            console.log("Crear tarjeta de dispositivo capturado correctamente");
            modal_instance.close();
        }

        if (event.type === "click" && event.target === document.getElementById("btn_editar_" + target.getAttribute("data-id"))) {
            console.log("Editar tarjeta de dispositivo capturado correctamente");

            const deviceId = parseInt(target.getAttribute("data-id") || "0");
            const viejoDevice = this.devices.find(d => d.id === deviceId);
            if (!viejoDevice) {
                console.log(`No se encontró el dispositivo con ID ${deviceId} para editar.`);
                return;
            }

            // Recordar cuál se está editando, para usarlo al Guardar
            this.idEditando = deviceId;

            // Cargar los datos ACTUALES en los inputs (se escribe .value, no se lee)
            (document.getElementById("modal_nombre_disp_edit") as HTMLInputElement).value = viejoDevice.name;
            (document.getElementById("modal_ubicacion_disp_edit") as HTMLInputElement).value = viejoDevice.description;

            M.Modal.getInstance(document.getElementById("modal_editar_dispositivo")).open();
        }

        if (event.type === "click" && event.target === document.getElementById("boton_modal_editar_dispositivo")) {
            console.log("Guardar cambios de dispositivo capturado correctamente");

            if (this.idEditando === null) {
                console.log("No hay un dispositivo seleccionado para editar.");
                return;
            }

            const deviceId = this.idEditando;
            const deviceToEdit = this.devices.find(d => d.id === deviceId);
            if (!deviceToEdit) {
                console.log(`No se encontró el dispositivo con ID ${deviceId} para guardar cambios.`);
                return;
            }

            deviceToEdit.type = parseInt((document.getElementById("modal_tipo_disp_edit") as HTMLSelectElement).value);
            if (deviceToEdit.type === 0) {
                deviceToEdit.state = deviceToEdit.state > 0 ? 1 : 0;
            }

            // Actualizar los datos del dispositivo con los valores de los inputs
            deviceToEdit.name = (document.getElementById("modal_nombre_disp_edit") as HTMLInputElement).value;
            deviceToEdit.description = (document.getElementById("modal_ubicacion_disp_edit") as HTMLInputElement).value;

            EditarDeviceDB(this.devices, deviceToEdit);

            // Cerrar el modal después de guardar los cambios
            M.Modal.getInstance(document.getElementById("modal_editar_dispositivo")).close();

            // Limpiar la variable de edición
            this.idEditando = null;
        }

        if (event.type === "click" && event.target === document.getElementById("boton_modal_cancelar_editar_dispositivo")) {
            console.log("Cancelar edición de dispositivo capturado correctamente");
            var modal_instance = M.Modal.getInstance(document.getElementById("modal_editar_dispositivo"));
            modal_instance.close(); // Cierra el modal al hacer clic en cancelar
            this.idEditando = null; // Limpiar la variable de edición
        }


        if (event.type === "click" && event.target === document.getElementById("boton_modal_cancelar")) {
            console.log("Cancelar agregado de dispositivo capturado correctamente");
            var modal_instance = M.Modal.getInstance(document.getElementById("modal_agregar_dispositivo"));
            modal_instance.close(); // Cierra el modal al hacer clic en cancelar
        }

        if (event.type === "change" && target.tagName === "INPUT" && (target.type === "checkbox" || target.type === "range")) {
            const deviceId = parseInt(target.getAttribute("data-id") || "0");
            const device = this.devices.find(d => d.id === deviceId);
            if (device) {
                device.state = (target.type === "checkbox")
                    ? (target.checked ? 1 : 0)      // switch → 0 o 1
                    : parseInt(target.value);       // slider → 0 a 100
                CambiarEstadoDevice(device);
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
    var elems_modal_agregar_dispositivo = document.getElementById("modal_agregar_dispositivo");
    var boton_modal_agregar_dispositivo = document.getElementById("boton_modal_agregar_dispositivo");
    var elems_modal_editar_dispositivo = document.getElementById("modal_editar_dispositivo");
    var boton_modal_editar_dispositivo = document.getElementById("boton_modal_editar_dispositivo");
    var boton_modal_cancelar_editar_dispositivo = document.getElementById("boton_modal_cancelar_editar_dispositivo");
    var boton_modal_cancelar = document.getElementById("boton_modal_cancelar");
    var modal_instance_agregar = M.Modal.init(elems_modal_agregar_dispositivo, null);
    var modal_instance_editar = M.Modal.init(elems_modal_editar_dispositivo, null);
    let dev_collection = document.getElementById("dev_collection") as HTMLElement;

    let mainListener = new MainListener();

    if (boton_agregar) {
        boton_agregar.addEventListener("click", mainListener);
    }

    if (boton_modal_agregar_dispositivo) {
        boton_modal_agregar_dispositivo.addEventListener("click", mainListener);
    }

    if (boton_modal_editar_dispositivo) {
        boton_modal_editar_dispositivo.addEventListener("click", mainListener);
    }

    if(boton_modal_cancelar_editar_dispositivo) {
        boton_modal_cancelar_editar_dispositivo.addEventListener("click", mainListener);
    }
    
    if(boton_modal_cancelar) {
        boton_modal_cancelar.addEventListener("click", mainListener);
    }

    dev_collection.addEventListener("change", mainListener);
    dev_collection.addEventListener("click", mainListener);

    mainListener.init();
});