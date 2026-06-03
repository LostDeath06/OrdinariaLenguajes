from odoo import models, fields


class ResPartner(models.Model):
    _inherit = 'res.partner'

    tarjeta_fidelidad_ids = fields.One2many(
        'cafeteria.fidelidad',
        'cliente_id',
        string='Tarjetas de fidelidad'
    )
    puntos_totales = fields.Integer(
        string='Puntos totales',
        compute='_compute_puntos_totales',
    )

    def _compute_puntos_totales(self):
        for partner in self:
            partner.puntos_totales = sum(partner.tarjeta_fidelidad_ids.mapped('puntos'))
