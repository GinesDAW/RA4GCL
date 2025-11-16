document.addEventListener("DOMContentLoaded", function() {

    //Creamos una clase Banco para gestionar las cuentas más adelante. Cada banco tiene un nombre y posibles cuentas asociadas. 
    class Banco {
        constructor(nombre) {
            this.nombre = nombre; //Guardamos el nombre del banco
            this.cuentas = {}; //Aqui guardaremos después las cuentas con su saldo
        }

        //Creamos una cuenta nueva con un código y un saldo inicial opcional
        crearCuenta(codigo, saldo = 0) {
            if (this.cuentas[codigo]) { //Comprobamos si ya existe una cuenta con ese código
                this.mostrarSeccion(`La cuenta ${codigo} ya existe.`); //Mostramos mensaje de error
                return; //Salimos de la función si ya existe
            }
            this.cuentas[codigo] = saldo; //Guardamos la cuenta con su saldo inicial

            //Mostramos la información indicando que se ha creado la cuenta correctamente
            this.mostrarSeccion(`Cuenta creada: ${codigo} con saldo ${saldo}€`, [[codigo, saldo]]);
        }

        //Método para actualizar el saldo de una cuenta, ya se un ingreso o una extracción
        actualizarCuenta(codigo, cantidad) {
            if (!this.cuentas[codigo]) { //Volvemos a comprobar si la cuenta existe previamente 
                this.mostrarSeccion(`La cuenta ${codigo} no existe.`);
                return;
            }
            this.cuentas[codigo] += cantidad; //Sumamos o restamos el dinero indicado. Usamos el += porque restar, al final, es sumar numeros enteros negativos.

            let tipo;
            if (cantidad >= 0) {//Detectamos si es ingreso o extracción según el valor
                tipo = "Ingreso"; // Si la cantidad es positiva o cero, es un ingreso
            } else {
                tipo = "Extracción"; // Si la cantidad es negativa, es una extracción
            } 

            //Mostramos el mensaje con la operación realizada y el saldo actualizado
            this.mostrarSeccion(
                `${tipo} de ${Math.abs(cantidad)}€ en la cuenta ${codigo}.Nuevo saldo: ${this.cuentas[codigo]}€`,
                [[codigo, this.cuentas[codigo]]]
            );
        }

        //Método para eliminar una cuenta siempre que exista y tenga saldo 0
        eliminarCuenta(codigo) {
            if (!this.cuentas[codigo]) { //Comprobamos si la cuenta existe, una vez más
                this.mostrarSeccion(`La cuenta ${codigo} no existe.`);
                return;
            }
            if (this.cuentas[codigo] !== 0) { //Si la cuenta tiene saldo distinto de 0, no se puede borrar
                this.mostrarSeccion(
                    `No se puede eliminar la cuenta ${codigo} porque tiene saldo ${this.cuentas[codigo]}€`,
                    [[codigo, this.cuentas[codigo]]]
                );
                return;
            }

            delete this.cuentas[codigo]; //Eliminamos la cuenta del objeto cuentas
            this.mostrarSeccion(`Cuenta ${codigo} eliminada correctamente.`); 
        }

        //Método para mostrar todas las cuentas existentes con su saldo.
        listarCuentas() {
            const cuentas = []; //Creamos un array donde guardaremos las cuentas. 

            //Recorremos todas las cuentas registradas
            for (let codigo in this.cuentas) {
                cuentas.push([codigo, this.cuentas[codigo]]); //Guardamos cada cuenta como fila de una tabla. Usamos push para añadir elementos al final del array
            }

            //Mostramos el listado final con todas las cuentas
            this.mostrarSeccion(`Listado final de cuentas del Banco: ${this.nombre}`, cuentas);
        }

        //Método para mostrar la información y las tablas en el HTML. Lo vinculamos con el main porque parece una opción flexible, que nos sigue dejando libertad para luego añadir divs más adelante
        mostrarSeccion(titulo, cuentas = []) {
            const main = document.querySelector("main"); 

            let html = `<section>`; 
            html += `<div>${titulo}</div>`; 

            
            if (cuentas.length > 0) { //Si hay cuentas, mostramos una tabla
                html += `<table border="1">`; //Creamos la tabla
                html += "<tr><th>Cuenta</th><th>Saldo</th></tr>"; 

                cuentas.forEach(row => {//Recorremos cada fila de datos y la añadimos a la tabla
                    html += `<tr><td>${row[0]}</td><td>${row[1]}€</td></tr>`;
                });

                html += "</table>";
            }

            html += `</section>`; 
            main.innerHTML += html; //Añadimos la sección al final del contenido de <main>
        }
    }

    //Creación y manipulación de las cuentas y banco para comprobar el funcionamiento. 
    //Va a mostrar valores raros directamente porque no hay un botón asociado que lo manipule, está hardcodeado. 

    const miBanco = new Banco("Banco Carlos III"); //Creamos un banco.

    miBanco.crearCuenta("11111", 55); //Creamos las cuentas. 
    miBanco.crearCuenta("22222", 0);
    miBanco.crearCuenta("33333", 66);

    miBanco.actualizarCuenta("11111", 20); //Ingresamos dinero en la primera cuenta
    miBanco.actualizarCuenta("22222", -10); //Intentamos retirar dinero de la segunda

    miBanco.eliminarCuenta("22222"); //Intentamos eliminar la cuenta 22222

    miBanco.actualizarCuenta("22222", 10); //Probamos a actualizar una cuenta que ya no existe
    miBanco.eliminarCuenta("22222"); //Probamos eliminarla de nuevo

    miBanco.listarCuentas(); //Listamos las cuentas.

});
