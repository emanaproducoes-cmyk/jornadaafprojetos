// Vercel Serverless Function
// Busca os dados de um cliente no Airtable a partir do token presente na URL
// (ex: jornada-af.vercel.app/?token=fazendaboavista2026)
//
// Variaveis de ambiente necessarias (configurar em Vercel > Settings > Environment Variables):
// AIRTABLE_TOKEN      -> Personal Access Token gerado em airtable.com/create/tokens
// AIRTABLE_BASE_ID     -> ID da base (comeca com "app...", esta na URL do Airtable)
// AIRTABLE_TABLE_NAME  -> Nome da tabela (opcional, padrao "Clientes")

export default async function handler(req: any, res: any) {
  const token = (req.query?.token || "").toString().trim()

  if (!token) {
    res.status(400).json({ error: "missing_token" })
    return
  }

  const AIRTABLE_TOKEN = process.env.AIRTABLE_TOKEN
  const AIRTABLE_BASE_ID = process.env.AIRTABLE_BASE_ID
  const AIRTABLE_TABLE_NAME = process.env.AIRTABLE_TABLE_NAME || "Clientes"

  if (!AIRTABLE_TOKEN || !AIRTABLE_BASE_ID) {
    res.status(500).json({ error: "server_not_configured" })
    return
  }

  try {
    // Escapa aspas para evitar quebrar a formula do Airtable
    // Comparacao case-insensitive: nao importa se o token foi digitado,
    // autocompletado ou copiado com letras maiusculas/minusculas diferentes.
    const safeToken = token.replace(/"/g, '\\"').toLowerCase()
    const formula = encodeURIComponent(`LOWER({Token}) = "${safeToken}"`)
    const url = `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${encodeURIComponent(
      AIRTABLE_TABLE_NAME,
    )}?filterByFormula=${formula}&maxRecords=1`

    const airtableRes = await fetch(url, {
      headers: { Authorization: `Bearer ${AIRTABLE_TOKEN}` },
    })

    if (!airtableRes.ok) {
      res.status(502).json({ error: "airtable_error" })
      return
    }

    const data = await airtableRes.json()
    const record = data.records?.[0]

    if (!record) {
      res.status(404).json({ error: "client_not_found" })
      return
    }

    const f = record.fields || {}

    const etapasConcluidas = [1, 2, 3, 4, 5].filter((n) => Boolean(f[`Etapa ${n} Concluída`]))

    const etapaAtualRaw = f["Etapa do Projeto"]
    const etapaAtual = etapaAtualRaw
      ? Number(etapaAtualRaw)
      : Math.min(5, Math.max(1, (etapasConcluidas[etapasConcluidas.length - 1] || 1)))

    res.setHeader("Cache-Control", "no-store")
    res.status(200).json({
      cliente: f["Nome do Cliente"] || "",
      empresa: f["Empresa"] || "",
      projeto: f["Empresa"] || "",
      dataUltimaEtapa: f["Data do Projeto"] || "",
      mensagemPersonalizada: f["Mensagem Personalizada"] || "",
      etapaAtual,
      etapasConcluidas,
    })
  } catch (err) {
    res.status(500).json({ error: "unexpected_error" })
  }
}
