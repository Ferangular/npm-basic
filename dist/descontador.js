"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Descontador = void 0;
const interval_1 = require("rxjs/internal/observable/interval");
const map_1 = require("rxjs/internal/operators/map");
const conversion_1 = require("./conversion");
/**
 * Descuenta de uno en uno desde el valor establecido hasta 0
 */
class Descontador {
    /**
     * @ignore
     */
    valorInicial = -1;
    /**
     * @ignore
     */
    constructor(valor = 5) {
        this.valorInicial = valor;
    }
    /**
     * Va descontando del valor inicial introducido hasta 0
     */
    start() {
        return (0, interval_1.interval)(1000).pipe((0, map_1.map)((sg) => {
            return (0, conversion_1.convertirSgAFormatoReloj)(this.valorInicial - sg, 2, this.valorInicial);
        }));
    }
}
exports.Descontador = Descontador;
//# sourceMappingURL=descontador.js.map