import dotenv from "dotenv";
dotenv.config({ path: ".env.test" });

import { jest } from "@jest/globals";

await jest.unstable_mockModule("../config/cloudinary.js", () => ({
  uploader: {
    upload: jest.fn().mockResolvedValue({
      secure_url: "https://fake-image.com/pizza.jpg",
      public_id: "fake123",
    }),
  },
}));

const request = (await import("supertest")).default;
const app = (await import("../app.js")).default;
const mongoose = (await import("mongoose")).default;
const Food = (await import("../models/Food.js")).default;

let foodId;

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_TEST_URL);
});

afterEach(async () => {
  await Food.deleteMany();
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

describe("FOODS CRUD", () => {
  it("GET /foods - should return list", async () => {
    const res = await request(app).get("/foods");

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it.only("POST /foods - should create food", async () => {
    const res = await request(app)
      .post("/foods")
      .field("name", "Pizza")
      .field("price", 25)
      .field("restaurantName", "Test")
      .field("categoryId", "64a1f1c2a1b2c3d4e5f67890")
      .field("favorite", false);

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("_id");

    foodId = res.body._id;
  });

  it("PUT /foods/:id - should update food", async () => {
    const food = await Food.create({
      name: "Burger",
      price: 20,
      restaurantName: "Test",
      categoryId: "64a1f1c2a1b2c3d4e5f67890",
      favorite: false,
    });

    const res = await request(app)
      .put(`/foods/${food._id}`)
      .send({ name: "Burger Updated" });

    expect(res.status).toBe(200);
    expect(res.body.name).toBe("Burger Updated");
  });

  it("DELETE /foods/:id - should delete food", async () => {
    const food = await Food.create({
      name: "X",
      price: 10,
      restaurantName: "Test",
      categoryId: "64a1f1c2a1b2c3d4e5f67890",
      favorite: false,
    });

    const res = await request(app).delete(`/foods/${food._id}`);

    expect(res.status).toBe(200);
  });
});
