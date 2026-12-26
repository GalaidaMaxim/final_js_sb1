const getRegions = async () => {
  const response = await fetch("/regions");
  const data = await response.json();
  console.log(data);
};

getRegions();
