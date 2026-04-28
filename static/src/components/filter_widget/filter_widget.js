/** @odoo-module **/

import { ListController } from "@web/views/list/list_controller";
import { useService } from "@web/core/utils/hooks";
import { CustomDialog } from "./filter_dialog";
import { registry } from "@web/core/registry";
import { listView } from '@web/views/list/list_view';


export class CustomWidgetFilter extends ListController {
    setup() {
        super.setup();
        this.dialog = useService("dialog");
        this.notification = useService("notification");
        this.isPartner = this.env.searchModel?.resModel === "res.partner";

    }

    openFilterWidget() {
        this.dialog.add(CustomDialog, {
            onConfirm: (domain) => {
                if (domain && domain.length) {
                    this.env.searchModel.splitAndAddDomain(domain);

                    this.notification.add("Filter applied successfully!", {
                        type: "success",
                    });
                } else {
                    this.notification.add("No filter provided.", {
                        type: "warning",
                    });
                } 
            },
        });
    }
}

registry.category("views").add("custom_filter", {
    ...listView,
    Controller: CustomWidgetFilter,
});