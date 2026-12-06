export default async function handler(req, res) {
  res.setHeader("Content-Type", "application/json");

  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Méthode non autorisée"
    });
  }

  return res.status(501).json({
    status: "preparation",
    message: "Le moteur IA de STERLING IA reste à connecter."
  });
}
