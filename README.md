# 🏛️ El Burócrata

**Videojuego educativo sobre administración pública, gobierno electrónico y normativa del Ecuador.**

Ponte en los zapatos de un funcionario público del Estado ecuatoriano y toma decisiones reales
sobre transparencia, protección de datos, ética, contratación pública y transformación digital.
Cada decisión te explica, con la norma aplicable, por qué es correcta o no.

🎮 **Jugar:** https://el-burocrata.vercel.app

---

## ✨ Características

- **150 casos** basados en situaciones reales de la administración pública ecuatoriana.
- **3 niveles** de dificultad: Fácil, Intermedio y Avanzado (este último con tiempo límite).
- **Partidas de 10 casos** con calificación final.
- **4 indicadores** de gestión: Ciudadanía, Presupuesto, Legalidad y Reputación.
- **Ranking diario** para competir.
- **Retroalimentación educativa** con la referencia legal en cada decisión.
- Música y efectos de sonido, diseño responsivo (computadora y celular).

## 📚 Normativa cubierta

Constitución 2008 · LOTAIP · LOPDP · LOSEP · COA · COOTAD · LOSNCP · COIP ·
Ley de Transformación Digital y Audiovisual · Ley de Comercio Electrónico.
Instituciones: Superintendencia de Protección de Datos, SERCOP, DIGERCIC, Contraloría,
CPCCS, Ministerio de Infraestructura y Tecnología, entre otras.

## 🛠️ Tecnología

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- [Zustand](https://github.com/pmndrs/zustand) para el estado del juego
- [Framer Motion](https://www.framer.com/motion/) para las animaciones
- Audio sintetizado con la Web Audio API (sin archivos externos)
- Desplegado en [Vercel](https://vercel.com)

## 🚀 Ejecutar en local

```bash
npm install
npm run dev
```

Abre http://localhost:3000 en el navegador.

## 📂 Estructura

- `src/data/cases/` — los 150 casos del juego (archivos JSON por tema)
- `src/components/` — pantallas y componentes (menú, tablero, modales)
- `src/services/caseEngine.ts` — selección de casos por nivel
- `src/store/gameStore.ts` — estado y reglas del juego
- `src/utils/` — puntajes, ranking, sonido

---

Proyecto educativo desarrollado para la enseñanza de gobierno electrónico y administración
pública en la Universidad Espíritu Santo (UEES).
