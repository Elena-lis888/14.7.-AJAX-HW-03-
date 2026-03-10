

const parser = new DOMParser();
const xmlString = `<list>
  <student>
    <name lang="en">
      <first>Ivan</first>
      <second>Ivanov</second>
    </name>
    <age>35</age>
    <prof>teacher</prof>
  </student>
  <student>
    <name lang="ru">
      <first>Петр</first>
      <second>Петров</second>
    </name>
    <age>58</age>
    <prof>driver</prof>
  </student>
</list>`;

const xmlDom = parser.parseFromString(xmlString, "text/xml");

const students = xmlDom.querySelectorAll("student");
const result = {
    list: []
};
students.forEach(student => {
const nameNode = xmlDom.querySelector("name");
const firstNode = xmlDom.querySelector("first");
const secondNode = xmlDom.querySelector("second");
const ageNode = xmlDom.querySelector("age");
const profNode = xmlDom.querySelector("prof");

const langAttr = nameNode.getAttribute('lang');

result.list.push ({
    name: `${firstNode.textContent} ${secondNode.textContent}`,
    age: Number(ageNode.textContent),
    prof: profNode.textContent,
    lang: langAttr
});
});
console.log('result', result);




