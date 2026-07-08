import http from 'node:http';

import 'dotenv/config';
import {envSchema} from './common/schema/schema.js';
import {createApp} from './app/index.js';

function main() {
    try{
        const app = createApp();
        const server = http.createServer(app);

        const {PORT} = envSchema.parse(process.env);
        
        server.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        })
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}

main();