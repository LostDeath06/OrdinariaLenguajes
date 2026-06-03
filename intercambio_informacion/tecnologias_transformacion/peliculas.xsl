<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

    <xsl:output method="html" indent="yes" encoding="UTF-8"/>

    <xsl:template match="/">
        <html lang="es">
            <head>
                <meta charset="UTF-8"/>
                <title>Catalogo de peliculas</title>
                <style>
                    body { font-family: Arial, sans-serif; max-width: 900px; margin: 2rem auto; padding: 1rem; background: #1c1c2e; color: #f5f5f5; }
                    h1 { color: #f1c40f; text-align: center; }
                    table { width: 100%; border-collapse: collapse; margin-top: 1rem; background: #2a2a40; }
                    th, td { padding: 0.6rem; border: 1px solid #555; text-align: left; }
                    th { background: #c0392b; }
                    tr:nth-child(even) { background: #1c1c2e; }
                    .nota { font-weight: bold; color: #f1c40f; }
                    .resumen { background: #2a2a40; padding: 1rem; border-left: 4px solid #f1c40f; margin-top: 1.5rem; }
                </style>
            </head>
            <body>
                <h1>Catalogo de peliculas</h1>
                <p>Generado a partir de <code>peliculas.xml</code> mediante XSLT 1.0.</p>

                <table>
                    <thead>
                        <tr>
                            <th>Titulo</th>
                            <th>Director</th>
                            <th>Anyo</th>
                            <th>Genero</th>
                            <th>Duracion</th>
                            <th>Nota</th>
                        </tr>
                    </thead>
                    <tbody>
                        <xsl:for-each select="peliculas/pelicula">
                            <xsl:sort select="nota" data-type="number" order="descending"/>
                            <tr>
                                <td><xsl:value-of select="titulo"/></td>
                                <td><xsl:value-of select="director"/></td>
                                <td><xsl:value-of select="@anyo"/></td>
                                <td><xsl:value-of select="@genero"/></td>
                                <td><xsl:value-of select="duracion"/> <xsl:value-of select="duracion/@unidad"/></td>
                                <td class="nota"><xsl:value-of select="nota"/></td>
                            </tr>
                        </xsl:for-each>
                    </tbody>
                </table>

                <div class="resumen">
                    <p><strong>Total de peliculas:</strong> <xsl:value-of select="count(peliculas/pelicula)"/></p>
                    <p><strong>Nota media:</strong> <xsl:value-of select="format-number(sum(peliculas/pelicula/nota) div count(peliculas/pelicula), '0.00')"/></p>
                    <p><strong>Duracion total:</strong> <xsl:value-of select="sum(peliculas/pelicula/duracion)"/> minutos</p>
                </div>

                <h2 style="color:#f1c40f; margin-top:2rem;">Peliculas con nota mayor o igual a 9</h2>
                <ul>
                    <xsl:for-each select="peliculas/pelicula[nota &gt;= 9]">
                        <li><xsl:value-of select="titulo"/> (<xsl:value-of select="@anyo"/>) - <xsl:value-of select="nota"/></li>
                    </xsl:for-each>
                </ul>
            </body>
        </html>
    </xsl:template>

</xsl:stylesheet>
