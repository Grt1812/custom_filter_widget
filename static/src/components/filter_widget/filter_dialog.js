/** @odoo-module **/

import { Component, useState, onWillStart } from "@odoo/owl";
import { useService } from "@web/core/utils/hooks";

export class CustomDialog extends Component {
    static template = "custom.filter.dialog";

    setup() {
        this.state = useState({
            name: "",
            category_id: 'all',
            selectionOptions: [],
            // date_from: "",
            // date_to: "",
        });
        this.orm = useService("orm");
        onWillStart(async () => {
            this.state.selectionOptions = await this.orm.searchRead(
                "res.partner.category",
                [],
                ["name"]
            );
        });
    }

    confirm() {
        const domain = [];

        if (this.state.name) {
            domain.push(["name", "ilike", this.state.name]);
        }
        if (this.state.category_id && this.state.category_id !== "all") {
            domain.push([
                "category_id",
                "in",
                [parseInt(this.state.category_id)]
            ]);
        }
        // if (this.state.date_from) {
        //     domain.push(["date_from", ">=", this.state.date_from]);
        // }
        // if (this.state.date_to) {
        //     domain.push(["date_to", "<=", this.state.date_to]);
        // }

        this.props.onConfirm(domain);
        this.props.close?.();
    }

    cancel() {
        this.props.close?.();
    }
}