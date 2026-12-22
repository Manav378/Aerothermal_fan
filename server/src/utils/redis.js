// Redis abhi band hai: cache hamesha khali, data MongoDB se aayega
const redisClient = {
  get: async () => null,
  setEx: async () => "OK",
};

export default redisClient;