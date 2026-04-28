{
    "name": "Custom_Filter_Widget",
    "version": "17.0.1.1",
    "summary": "Custom Filter Widget",
    "description": "Custom Filter Widget",
    "category": "Customization",

    "author": "Gratien",
    "website": "",
    "license": "LGPL-3",

    "depends": [
        "base",
        "web"
    ],

    "data": [
        "views/partner_views.xml"
    ],

    "assets": {
        'web.assets_backend': [
                "custom_filter_widget/static/src/components/filter_widget/filter_widget.js",
                "custom_filter_widget/static/src/components/filter_widget/filter_dialog.js",

                "custom_filter_widget/static/src/components/filter_widget/filter_widget.xml",
                "custom_filter_widget/static/src/components/filter_widget/filter_dialog.xml",
            ]
    },

    "installable": True,
    "application": False,
    "auto_install": False
}
