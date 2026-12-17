// Composição da cena da abertura: painéis de código e etiquetas técnicas a derivar
// em camadas, com uma grelha em perspectiva no horizonte.
//
// Cada peça: snippet (id em SNIPPETS) ou chip (texto curto), x = ponto de partida no
// percurso da deriva (0 a 1), y = topo em % da altura do palco, w = largura em vw,
// op = opacidade. A deriva vai de fora da borda esquerda até fora da direita.

// Profundidade (parallax do cursor) e saída (quanto sobe com o scroll, em alturas de ecrã)
export const LAYERS = {
  sky: { depth: 0.05, exit: 0.06 },
  far: { depth: 0.18, exit: 0.16, duration: 150 },
  horizon: { depth: 0.34, exit: 0.32, duration: 110 },
  graph: { depth: 0.58, exit: 0.6, scale: -0.14, fade: [0.28, 0.58] },
  front: { depth: 1, exit: 1.25, scale: 0.38, duration: 80 },
}

// Excertos ligados aos projectos do portfólio
export const SNIPPETS = {
  hotelrez: {
    file: 'ReservaController.java',
    code: ['@GetMapping("/reservas")', 'public List<Reserva> listar() {', '  return service.todas();', '}'],
  },
  ocr: {
    file: 'ocr/main.py',
    code: ['@app.post("/ocr")', 'async def extrair(doc: UploadFile):', '    texto = await ler(doc)', '    return {"texto": texto}'],
  },
  academico: {
    file: 'relatorio.sql',
    code: ['SELECT curso, COUNT(*) AS total', 'FROM estudantes', 'GROUP BY curso;'],
  },
  terminal: {
    file: 'terminal',
    code: ['$ mvn spring-boot:run', '✓ Started HotelRez in 2.4s', '✓ Tomcat on port 8080'],
  },
  porto: {
    file: 'GET /api/camioes/eta',
    code: ['{', '  "status": 200,', '  "fronteira": "Ressano Garcia",', '  "eta": "14:32"', '}'],
  },
}

export const PANELS = {
  far: {
    desktop: [
      { chip: 'GET /api/v1', x: 0.1, y: 20, op: 0.5 },
      { chip: '200 OK', x: 0.32, y: 30, op: 0.4 },
      { chip: 'JWT ✓', x: 0.55, y: 16, op: 0.45 },
      { chip: '<React />', x: 0.78, y: 26, op: 0.45 },
      { chip: 'RabbitMQ', x: 0.94, y: 34, op: 0.35 },
    ],
    mobile: [
      { chip: 'GET /api/v1', x: 0.15, y: 27, op: 0.45 },
      { chip: '200 OK', x: 0.55, y: 33, op: 0.4 },
      { chip: '<React />', x: 0.85, y: 24, op: 0.4 },
    ],
  },
  horizon: {
    desktop: [
      { snippet: 'academico', x: 0.12, y: 40, w: 15, op: 0.4 },
      { snippet: 'terminal', x: 0.62, y: 43, w: 14, op: 0.4 },
    ],
    mobile: [{ snippet: 'academico', x: 0.3, y: 44, w: 50, op: 0.4 }],
  },
  front: {
    desktop: [
      { snippet: 'hotelrez', x: 0.08, y: 36, w: 21, op: 0.7 },
      { snippet: 'ocr', x: 0.45, y: 44, w: 22, op: 0.6 },
      { snippet: 'porto', x: 0.8, y: 30, w: 18, op: 0.7 },
    ],
    mobile: [
      { snippet: 'hotelrez', x: 0.25, y: 40, w: 62, op: 0.6 },
      { snippet: 'porto', x: 0.8, y: 47, w: 54, op: 0.6 },
    ],
  },
}

// O "muro": painéis enormes e desfocados, escondidos abaixo do ecrã até à saída
export const WALL = [
  { snippet: 'ocr', left: -8, top: 0, w: 60 },
  { snippet: 'hotelrez', left: 46, top: 6, w: 64 },
  { snippet: 'porto', left: -18, top: 26, w: 70 },
  { snippet: 'academico', left: 40, top: 34, w: 72 },
  { snippet: 'terminal', left: 5, top: 52, w: 80 },
]
