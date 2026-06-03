{
    'name': 'Cafeteria Fidelidad',
    'version': '17.0.1.0.0',
    'summary': 'Modulo de tarjeta de fidelidad para Cafeteria Aroma',
    'description': """
Modulo de ejemplo que integra Contactos, Ventas y un modelo propio
para llevar el saldo de puntos de fidelidad de cada cliente.
    """,
    'author': 'Christian Velasquez',
    'category': 'Sales',
    'depends': ['base', 'contacts', 'sale_management'],
    'data': [
        'security/ir.model.access.csv',
        'views/fidelidad_views.xml',
        'views/partner_views.xml',
    ],
    'installable': True,
    'application': True,
    'license': 'LGPL-3',
}
