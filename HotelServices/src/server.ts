import express from "express";
import { serverConfig} from "./config"
import v1Router from "./routers/v1/index.router";
import v2Router from "./routers/v2/index.router";
import { genericErrorHandler } from './middlewares/error.middleware';


import logger from "./config/logger.config";
import { attachCorrelationIdMiddleware } from './middlewares/correlation.middleware';
import sequelize from "./db/models/sequelize";
import Hotel from "./db/models/hotel";

const app = express();


app.use(express.json());

/**
 * Registering all the routers and their corresponding routes with out app server object.
 */
app.use(attachCorrelationIdMiddleware);
app.use("/api/v1",v1Router);
app.use("/api/v2",v2Router);


app.use(genericErrorHandler);





app.listen(serverConfig.PORT, async () => {
    logger.info(`Server is running on http://localhost:${serverConfig.PORT}`);
    logger.info(`press control plus contol plus c to stop the server`);
    await sequelize.authenticate();
    logger.info('Database connection has been done successfully');


    try {
        const hotel = await Hotel.create({

            name : 'Bajwi Hotel',
            address :'Kokrajhar',
            location : '9 miles',
            rating : 5,
            ratingCount : 20
        })
    
        logger.info('Hotel created Succesfully' , hotel.toJSON());
    } catch (error) {
        logger.error('Something went wrong in db queries' , error)
    }

});
