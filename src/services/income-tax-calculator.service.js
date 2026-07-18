import { XMLParser } from 'fast-xml-parser';

const tableColumns = {
  'T1RXXXXG8': {
    description: 'Income'
  },
  'T1RXXXXG10': {
    description: 'Tax'
  },
  'T1RXXXXG12': {
    description: 'MilitaryTax'
  },
  'T1RXXXXG13S': {
    description: 'IncomeCode'
  }
}

const incomeCodes = {
  '185': {
    'Destination': '10.1'
  },
  '102': {
    'Destination': '10.2'
  },
  '126': {
    'Destination': '10.13'
  },
  '204': {
    'Destination': '11.3'
  },
  '129': {
    'Destination': '11.3'
  }
}

export function calculate(xmlBuffer) {
  const parser = new XMLParser({
    ignoreAttributes: false
  });

  const xmlObj = parser.parse(xmlBuffer.toString());

  const tags = new Map();
  traverse(xmlObj, tags);

  var result = sumUp(tags);

  return Object.fromEntries(result);
}

function sumUp(tags)
{
  var result = new Map();
  for (const [_, value] of tags)
  {
    if (!value['IncomeCode']) continue;
    
    const incomeCode = value['IncomeCode'].slice(0, 3);
    const destination = incomeCodes[incomeCode]['Destination'];
    const output = getOrAdd(result, destination, {'Income': 0, 'Tax': 0, 'MilitaryTax': 0});
    output['Income'] += value['Income'];
    output['Tax'] += value['Tax'];
    output['MilitaryTax'] += value['MilitaryTax']
  }

  return result;
}

function traverse(node, tags) {
  if (typeof node !== 'object' || node === null) return;

  for (const key of Object.keys(node)) {
    if (Object.keys(tableColumns).includes(key))
    {
      const elements = node[key];
      for (const element of elements)
      {
        const rowNumber = element['@_ROWNUM'];
        const val = getOrAdd(tags, rowNumber, {});
        val[tableColumns[key].description] = element['#text'];
      }
    }
    traverse(node[key], tags);
  }
}

function getOrAdd(map, key, value){
  if (!map.has(key)) {
    map.set(key, value);
  }

  return map.get(key);
}
