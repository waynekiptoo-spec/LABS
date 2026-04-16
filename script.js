const data = [
  ["Thuli", "Khuli"],
  ["Mbali"],
  ["Molly"]
];

function combineUsers(arrays) {
  const users = arrays.flat();

  const merge_date = "2026-04-16";

  return {
    users,
    merge_date
  };
}

console.log(combineUsers(data));


