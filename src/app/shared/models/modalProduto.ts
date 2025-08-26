import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { Produto } from "./produto";

export interface ModalProduto {
    produto: Produto,
    service: NgbModal,
    isInclude: boolean
}