"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Contador = void 0;
const interval_1 = require("rxjs/internal/observable/interval");
const map_1 = require("rxjs/internal/operators/map");
const conversion_1 = require("./conversion");
/**
 * Cuenta de manera ascendente de 1 en 1
 */
class Contador {
    /**
     * @ignore
     */
    valorLImite = -1;
    /**
     * @ignore
     */
    constructor(limite = 5) {
        this.valorLImite = limite;
    }
    /**
     * CUenta de 0 hasta el límite establecido
     */
    start() {
        return (0, interval_1.interval)(1000).pipe((0, map_1.map)((sg) => {
            return (0, conversion_1.convertirSgAFormatoReloj)(sg, 1, this.valorLImite);
        }));
    }
}
exports.Contador = Contador;
//# sourceMappingURL=contador.js.map