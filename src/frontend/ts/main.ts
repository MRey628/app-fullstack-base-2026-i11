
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

function CambiarEstadoDevice(deviceId: number, newState: boolean): void {
    let consulta: XMLHttpRequest = new XMLHttpRequest();
    consulta.onreadystatechange = () => {
        if (consulta.readyState == 4) {
            if (consulta.status == 200) {
                console.log(`Device ID ${deviceId} su estado cambió a ${newState}`);
            } else {
                alert("Error" + consulta.status);
            }
        }
    }
    /*consulta.open("POST", `http://localhost:8000/devices/${deviceId}/state`, true);
    consulta.setRequestHeader("Content-Type", "application/json");
    consulta.send(JSON.stringify({ state: newState }));*/
}

function CrearTarjetaDevice(device: Device): void {
    let dev_coleccion: HTMLElement = document.getElementById("dev_collection") as HTMLElement;
    dev_coleccion.insertAdjacentHTML("beforeend", `<div class="card blue-grey darken-1">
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
                            </div>
                            </div>
                        </div>`);
}


class ListenerClickPresentar implements EventListenerObject {
    handleEvent(event: Event): void {
        if (event.type === "click" && event.target === document.getElementById("boton_agregar")) {
            /*empleado.mostrarinformacion();
            cliente.mostrarinformacion();
            proveedor.mostrarinformacion();*/
        }
    }
}

class ListenerClickEnviar implements EventListenerObject {
    
    private nombre : string = "";
    private email: string = "";
    private password: string = "";
    private texto_rx: string = "";
    
    private devices: Device[];          // 1 y 2: declara la propiedad privada

    constructor(devices: Device[]) {
        this.devices = devices;          // 3: guarda el parámetro en la propiedad
    }


    
    handleEvent(event: Event): void {
        let elemento : HTMLInputElement = <HTMLInputElement>event.target;
        if (event.type === "click" && event.target === document.getElementById("boton_enviar")) {
            this.buscarDevices(event);
            console.log("Evento capturado correctamente");
        }
        else
        {
            if(elemento && elemento.tagName === "INPUT" && elemento.type === "checkbox") {
                const deviceId = parseInt(elemento.getAttribute("data-id") || "0");
                const device = this.devices.find(d => d.id === deviceId);
                if (device) {
                    device.state = elemento.checked;
                    console.log(`Device ID ${device.id} su estado cambió a ${device.state}`);
                }
                this.buscarDevices(event);
            }
        }
    }
    private buscarDevices(event: Event): void {
        let consulta: XMLHttpRequest = new XMLHttpRequest();
        consulta.onreadystatechange = () => {
            if (consulta.readyState == 4) {
                if (consulta.status == 200) {
                    let dispInput = document.getElementById("disp") as HTMLInputElement;
                    let ubicacionInput = document.getElementById("ubicacion") as HTMLInputElement;
                    let estadoInput = document.getElementById("estado") as HTMLInputElement;
                    
                    //this.texto_rx = consulta.responseText;
                    let div: HTMLElement = document.getElementById("textarea_1") as HTMLElement;
                    //div.innerHTML = this.texto_rx;

                    let dev_recibidos: Device[] = JSON.parse(consulta.responseText);

                    console.log("Devices recibidos correctamente");

                    for(let a of dev_recibidos){
                        if(!this.devices.some(d => d.name === a.name)) {
                            div.innerHTML += "ID: " + a.id + " - Nombre: " + a.name + " - Descripción: " + a.description + " - Estado: " + (a.state ? "Encendido" : "Apagado") + " - Tipo: " + a.type + "\n";
                            console.log("ID: " + a.id + " - Nombre: " + a.name + " - Descripción: " + a.description + " - Estado: " + (a.state ? "Encendido" : "Apagado") + " - Tipo: " + a.type);
                            CrearTarjetaDevice(a);
                            this.devices.push(a);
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

}

class ListenerClickAgregar implements EventListenerObject {

    private devices: Device[];          // 1 y 2: declara la propiedad privada

    constructor(devices: Device[]) {
        this.devices = devices;          // 3: guarda el parámetro en la propiedad
    }

    handleEvent(event: Event): void {
        if (event.type === "click" && event.target === document.getElementById("boton_modal_agregar_dispositivo")) {
            var nombre_disp = (document.getElementById("modal_nombre_disp") as HTMLInputElement).value;
            var ubicacion_disp = (document.getElementById("modal_ubicacion_disp") as HTMLInputElement).value;
            //var estado_disp = (document.getElementById("modal_estado_disp") as HTMLInputElement).checked;
            var modal_instance = M.Modal.getInstance(document.getElementById("modal_agregar_dispositivo"));

            let newDevice: Device = {
                id: this.devices.length + 1,
                name: nombre_disp,
                description: ubicacion_disp,
                state: false,
                type: 1 // Asignar un tipo por defecto, puedes cambiarlo según tus necesidades
            };

            this.devices.push(newDevice);
            CrearTarjetaDevice(newDevice);
            console.log("Crear tarjeta de dispositivo capturado correctamente");
            modal_instance.close();
        }

        if (event.type === "click" && event.target === document.getElementById("boton_modal_cancelar")) {
            console.log("Cancelar agregado de dispositivo capturado correctamente");
            var modal_instance = M.Modal.getInstance(document.getElementById("modal_agregar_dispositivo"));
            modal_instance.close(); // Cierra el modal al hacer clic en cancelar
        }

        const target = event.target as HTMLInputElement;
        if (target && target.tagName === "INPUT" && target.type === "checkbox") {
            const deviceId = parseInt(target.getAttribute("data-id") || "0");
            const device = this.devices.find(d => d.id === deviceId);
            if (device) {
                device.state = target.checked;
                console.log(`Device ID ${device.id} su estado cambió a ${device.state}`);
                CambiarEstadoDevice(device.id, device.state);
            }
        }
    }
}

declare const M: any

class ListenerClickCancelarModal {
    handleEvent(event: Event): void {
        if (event.type === "click" && event.target === document.getElementById("boton_modal_cancelar")) {
            console.log("Cancelar agregado de dispositivo capturado correctamente");
            var modal_instance = M.Modal.getInstance(document.getElementById("modal_agregar_dispositivo"));
            modal_instance.close(); // Cierra el modal al hacer clic en cancelar
        }
    }
}

window.addEventListener("load", () => {
    let boton_agregar = document.getElementById("boton_agregar");
    let botonEnviar = document.getElementById("boton_enviar");
    var elems = document.getElementById("modal_agregar_dispositivo");
    var boton_modal_agregar_dispositivo = document.getElementById("boton_modal_agregar_dispositivo");
    var boton_modal_cancelar = document.getElementById("boton_modal_cancelar");
    var modal_instance = M.Modal.init(elems, null);
    let dev_collection = document.getElementById("dev_collection") as HTMLElement;

    let Devices: Device[] = []; // Inicializa el array de dispositivos vacío

    let listenerAgregar = new ListenerClickAgregar(Devices);

    if (boton_agregar) {
        boton_agregar.addEventListener("click", listenerAgregar);
    }
    if (botonEnviar) {
        botonEnviar.addEventListener("click", new ListenerClickEnviar(Devices));
    }
    if (boton_modal_agregar_dispositivo) {
        boton_modal_agregar_dispositivo.addEventListener("click", listenerAgregar);
        document.getElementById("dev_collection")!.addEventListener("change", listenerAgregar);
    }
    if(boton_modal_cancelar) {
        boton_modal_cancelar.addEventListener("click", new ListenerClickCancelarModal());
    }

    dev_collection.addEventListener("change", listenerAgregar);
});