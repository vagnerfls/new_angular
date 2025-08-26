import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { Pessoa } from "./pessoa";

export interface ModalPessoa {
    pessoa: Pessoa,
    service: NgbModal,
    isInclude: boolean
}
