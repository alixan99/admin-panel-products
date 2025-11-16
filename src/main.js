const DOM = {
  type: 'body',
  classNames: [],
  id: null,
  children: [
    {
      type: 'div',
      classNames: ['wrapper'],
      id: null,
      children: [
        {
          type: 'header',
          classNames: ['header', 'container', 'mb-8'],
          id: null,
          children: [],
        },
        {
          type: 'div',
          classNames: ['main', 'container', 'mb-8'],
          id: null,
          children: [
            {
              type: 'div',
              classNames: ['products', 'mb-8'],
              id: 'unicalId',
              children: [
                {
                  type: 'div',
                  classNames: ['product'],
                  id: null,
                  children: [],
                },
                {
                  type: 'div',
                  classNames: ['product'],
                  id: null,
                  children: [],
                },
                {
                  type: 'div',
                  classNames: ['product'],
                  id: null,
                  children: [],
                },
              ],
            },
          ],
        },
        {
          type: 'footer',
          classNames: ['footer', 'container'],
          id: null,
          children: [],
        },
      ],
    },
  ],
};

function checkSelector(element, selector) {
  if (selector.startsWith('.')) {
    const className = selector.slice(1);
    return element.classNames.includes(className);
  }

  if (selector.startsWith('#')) {
    const id = selector.slice(1);
    return element.id == id;
  }

  return element.type == selector;
}

function querySelector(node, params) {
  if (checkSelector(node, params)) {
    return node;
  }
  if (node.children) {
    for (let i = 0; i < node.children.length; i++) {
      const found = querySelector(node.children[i], params);
      if (found) {
        return found;
      }
    }
  }
  return null;
}

function querySelectorAll(node, params) {
  let result = [];
  if (checkSelector(node, params)) {
    result.push(node);
  }

  if (node.children) {
    for (let i = 0; i < node.children.length; i++) {
      result = result.concat(querySelectorAll(node.children[i], params));
    }
  }
  return result;
}

const firstProduct = querySelector(DOM, '.product');
console.log(firstProduct);

const allProducts = querySelectorAll(DOM, '.product');
console.log(allProducts);
