from odoo import models, fields, api


class TarjetaFidelidad(models.Model):
    _name = 'cafeteria.fidelidad'
    _description = 'Tarjeta de fidelidad'
    _rec_name = 'codigo'

    codigo = fields.Char(string='Codigo', required=True, copy=False, default='Nuevo')
    cliente_id = fields.Many2one('res.partner', string='Cliente', required=True)
    puntos = fields.Integer(string='Puntos acumulados', default=0)
    nivel = fields.Selection([
        ('bronce', 'Bronce'),
        ('plata', 'Plata'),
        ('oro', 'Oro'),
    ], string='Nivel', compute='_compute_nivel', store=True)
    fecha_alta = fields.Date(string='Fecha de alta', default=fields.Date.today)
    activa = fields.Boolean(string='Activa', default=True)

    @api.depends('puntos')
    def _compute_nivel(self):
        for tarjeta in self:
            if tarjeta.puntos >= 500:
                tarjeta.nivel = 'oro'
            elif tarjeta.puntos >= 100:
                tarjeta.nivel = 'plata'
            else:
                tarjeta.nivel = 'bronce'

    @api.model_create_multi
    def create(self, vals_list):
        for vals in vals_list:
            if vals.get('codigo', 'Nuevo') == 'Nuevo':
                vals['codigo'] = self.env['ir.sequence'].next_by_code('cafeteria.fidelidad') or 'FID0001'
        return super().create(vals_list)

    def anadir_puntos(self, cantidad):
        for tarjeta in self:
            tarjeta.puntos += cantidad
