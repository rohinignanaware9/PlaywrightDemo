import fs from 'fs';

export function getTestData(fileName: string) {

  const data = fs.readFileSync(
    `./testdata/${fileName}`,
    'utf-8'
  );

  return JSON.parse(data);
}

export default getTestData;