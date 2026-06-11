export const getMapData = async (req, res) => {
  try {
    const { cep } = req.query;

    const cepResponse = await fetch(
      `https://brasilapi.com.br/api/cep/v2/${cep}`,
    );

    const cepData = await cepResponse.json();

    const fullAddress = `${cepData.street}, ${cepData.neighborhood}, ${cepData.city}, ${cepData.state}, Brasil`;

    const response = await fetch(
      `https://api.opencagedata.com/geocode/v1/json?key=${process.env.OPENCAGE_API_KEY}&q=${encodeURIComponent(fullAddress)}&pretty=1&no_annotations=1`,
    );

    const geoData = await response.json();

    const location = geoData.results[0]?.geometry;

    if (!location) {
      return res.status(404).json({
        error: "Localização não encontrada",
      });
    }

    return res.json({
      lat: location.lat,
      lng: location.lng,
      address: fullAddress,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      error: "Erro ao buscar localização",
    });
  }
};
