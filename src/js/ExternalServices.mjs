const baseUrl = import.meta.env.VITE_SERVER_URL;

async function convertToJson(res) {
  const jsonresponse = await res.json()
  if (res.ok) {
    return jsonresponse;
  } else {
    throw {
      name: "servicesError",
      message: jsonresponse
    };
  }
}

export default class ExternalServices {
  constructor(category) {
    // this.category = category;
    //this.path = `../public/json/${this.category}.json`;
  }
  async getData(category) {
    const response = await fetch(`${baseUrl}products/search/${category}`);
    const data = await convertToJson(response);
    return data.Result;
  }
  async findProductById(id) {
    const response = await fetch(`${baseUrl}product/${id}`);
    const data = await convertToJson(response);
    console.log(data.Result);

    return data.Result;
  }

  async checkout(payload) {
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    };

    return await fetch(`${baseUrl}checkout`, options).then(convertToJson);
  }
}
