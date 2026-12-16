
const playerService = require('../services/player.service');

async function join(req, res, next) {
  try {
      const result = await playerService.joinPlayer(
            req.params.code,
                  req.user,
                        req.body
                            );

                                return res.status(result.rejoined ? 200 : 201).json({
                                      data: result,
                                          });
                                            } catch (error) {
                                                next(error);
                                                  }
                                                  }

                                                  async function list(req, res, next) {
                                                    try {
                                                        const result = await playerService.listPlayers(req.params.code);
                                                            return res.status(200).json({ data: result });
                                                              } catch (error) {
                                                                  next(error);
                                                                    }
                                                                    }

                                                                    module.exports = { join, list };
                                                                    