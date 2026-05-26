import mongoose from 'mongoose';

const connectDB = async () => {

  const connection_string = process.env.DATABASE_URL;

  if(!connection_string) {
    throw new Error (
      'Connection String not Set'
    )
  }

  try {
    const conn = await mongoose.connect(connection_string);
    console.log(`MongoDB Connected: ${conn.connection.host} ${conn.connection.name}`);
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

export default connectDB;
