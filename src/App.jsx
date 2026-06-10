import { Button, VStack, Grid, Box, Center } from "@chakra-ui/react";
import { useQuery } from "@tanstack/react-query";

const fetchUsers=async ()=>{
  const response=await fetch("https://jsonplaceholder.typicode.com/users")
  return response.json()
}

function App() {
  const {data,isLoading ,error}=useQuery({
    queryKey:["users"],
    queryFn:fetchUsers
  })

  if(isLoading ){
    return <div>Loading...</div>
  }
  return (
    <VStack>
    <VStack>
      <Button colorScheme="teal" size="xs">XS</Button>
      <Button colorScheme="teal" size="sm">SM</Button>
      <Button colorScheme="teal" size="md">MD</Button>
      <Button colorScheme="teal" size="lg">LG</Button>
    </VStack>

    <Grid templateColumns="1fr 1fr 2fr" gap={4} pt={"100px"} mt={2}>
      <Box bg="red.200" p={4}>1</Box>
      <Box bg="green.200" p={4}>2</Box>
      <Box bg="blue.200" p={4}>3</Box>
      <Box bg="yellow.200" p={4}>4</Box>
      <Box bg="purple.200" p={4}>5</Box>
      <Box bg="pink.200" p={4}>6</Box>
    </Grid>

    <Box bg="blue.200" w="200px" h="100px" textAlign={"center"} display={"flex"} justifyContent={"center"} alignItems={"center"}>Testing</Box>

    <Center h="100px" w="200px" bg="blue.200">
      <Box>Testing</Box>
    </Center>

    {data && data.map((user)=>{
      return(
        <Box key={user.id} p={4} borderWidth="1px" borderRadius="md" w="300px">
          {user.username}
        </Box>
      )
    })}
  </VStack>
  );
}

export default App;