import express from 'express';

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'parametrization-service' });
});

// TODO: CAI, lotes, tarifas, límites

const PORT = process.env.PORT || 3015;
app.listen(PORT, () => console.log(`Parametrization Service en puerto ${PORT}`));
