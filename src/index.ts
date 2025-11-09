import { greet } from './utils/greet.js';

const main = async (): Promise<void> => {
    console.log('🚀 Modern Node.js + TypeScript with ES Modules');

    const message = greet('Developer');
    console.log(message);

    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('✅ Setup works!');
};

main().catch((error) => {
    console.error('❌ Error:', error);
    process.exit(1);
});