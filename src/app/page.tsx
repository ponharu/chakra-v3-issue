import { Box, Card, Heading, Stack, StackSeparator, Text, VStack } from '@chakra-ui/react';

import {
    AccordionItem,
    AccordionItemContent,
    AccordionItemTrigger,
    AccordionRoot,
} from '@/components/ui/accordion';
import { Provider } from "@/components/ui/provider";

const Page = async () => {
    const ids = [
        'aaaa_aaaaa_1.bbbb_bbbbb_2_cccc_ccccc_3_ddddd_4',
        'aaaa_aaaaa_2.bbbb_bbbbb_2',
    ];

    return (
        <Provider>
            <VStack align="stretch">
                <VStack align="stretch">
                    <Heading as="h1" size="lg">
                        AAAAAAAAAAAAAAAAAAAA
                    </Heading>
                    <Text color="gray.600" fontSize="sm">
                        AAAAAAAAAAAAAAAAAAAA
                    </Text>
                </VStack>
                <VStack align="stretch">
                    <Heading as="h1" size="lg">
                        AAAAAAAAAAAAAAAAAAAA
                    </Heading>
                    <Text color="gray.600" fontSize="sm">
                        AAAAAAAAAAAAAAAAAAAA
                    </Text>
                </VStack>
                <VStack align="stretch">
                    <Heading as="h1" size="lg">
                        AAAAAAAAAAAAAAAAAAAA
                    </Heading>
                    <Text color="gray.600" fontSize="sm">
                        AAAAAAAAAAAAAAAAAAAA
                    </Text>
                </VStack>
                <VStack align="stretch">
                    <Heading as="h1" size="lg">
                        AAAAAAAAAAAAAAAAAAAA
                    </Heading>
                    <Text color="gray.600" fontSize="sm">
                        AAAAAAAAAAAAAAAAAAAA
                    </Text>
                </VStack>
                <VStack align="stretch">
                    <Heading as="h1" size="lg">
                        AAAAAAAAAAAAAAAAAAAA
                    </Heading>
                    <Text color="gray.600" fontSize="sm">
                        AAAAAAAAAAAAAAAAAAAA
                    </Text>
                </VStack>
                <VStack align="stretch">
                    <Heading as="h1" size="lg">
                        AAAAAAAAAAAAAAAAAAAA
                    </Heading>
                    <Text color="gray.600" fontSize="sm">
                        AAAAAAAAAAAAAAAAAAAA
                    </Text>
                </VStack>
                <VStack align="stretch">
                    <Heading as="h1" size="lg">
                        AAAAAAAAAAAAAAAAAAAA
                    </Heading>
                    <Text color="gray.600" fontSize="sm">
                        AAAAAAAAAAAAAAAAAAAA
                    </Text>
                </VStack>
                <VStack align="stretch">
                    <Heading as="h1" size="lg">
                        AAAAAAAAAAAAAAAAAAAA
                    </Heading>
                    <Text color="gray.600" fontSize="sm">
                        AAAAAAAAAAAAAAAAAAAA
                    </Text>
                </VStack>
                <VStack align="stretch">
                    <Heading as="h1" size="lg">
                        AAAAAAAAAAAAAAAAAAAA
                    </Heading>
                    <Text color="gray.600" fontSize="sm">
                        AAAAAAAAAAAAAAAAAAAA
                    </Text>
                </VStack>
                <VStack align="stretch">
                    <Heading as="h1" size="lg">
                        AAAAAAAAAAAAAAAAAAAA
                    </Heading>
                    <Text color="gray.600" fontSize="sm">
                        AAAAAAAAAAAAAAAAAAAA
                    </Text>
                </VStack>
                <VStack align="stretch">
                    <Heading as="h1" size="lg">
                        AAAAAAAAAAAAAAAAAAAA
                    </Heading>
                    <Text color="gray.600" fontSize="sm">
                        AAAAAAAAAAAAAAAAAAAA
                    </Text>
                </VStack>
                <VStack align="stretch">
                    <Heading as="h1" size="lg">
                        AAAAAAAAAAAAAAAAAAAA
                    </Heading>
                    <Text color="gray.600" fontSize="sm">
                        AAAAAAAAAAAAAAAAAAAA
                    </Text>
                </VStack>
                <VStack align="stretch">
                    <Heading as="h1" size="lg">
                        AAAAAAAAAAAAAAAAAAAA
                    </Heading>
                    <Text color="gray.600" fontSize="sm">
                        AAAAAAAAAAAAAAAAAAAA
                    </Text>
                </VStack>
                <VStack align="stretch">
                    <Heading as="h1" size="lg">
                        AAAAAAAAAAAAAAAAAAAA
                    </Heading>
                    <Text color="gray.600" fontSize="sm">
                        AAAAAAAAAAAAAAAAAAAA
                    </Text>
                </VStack>
                <VStack align="stretch">
                    <Heading as="h1" size="lg">
                        AAAAAAAAAAAAAAAAAAAA
                    </Heading>
                    <Text color="gray.600" fontSize="sm">
                        AAAAAAAAAAAAAAAAAAAA
                    </Text>
                </VStack>
                <VStack align="stretch">
                    <Heading as="h1" size="lg">
                        AAAAAAAAAAAAAAAAAAAA
                    </Heading>
                    <Text color="gray.600" fontSize="sm">
                        AAAAAAAAAAAAAAAAAAAA
                    </Text>
                </VStack>
                <VStack align="stretch">
                    <Heading as="h1" size="lg">
                        AAAAAAAAAAAAAAAAAAAA
                    </Heading>
                    <Text color="gray.600" fontSize="sm">
                        AAAAAAAAAAAAAAAAAAAA
                    </Text>
                </VStack>
                <VStack align="stretch">
                    <Heading as="h1" size="lg">
                        AAAAAAAAAAAAAAAAAAAA
                    </Heading>
                    <Text color="gray.600" fontSize="sm">
                        AAAAAAAAAAAAAAAAAAAA
                    </Text>
                </VStack>
                <VStack align="stretch">
                    <Heading as="h1" size="lg">
                        AAAAAAAAAAAAAAAAAAAA
                    </Heading>
                    <Text color="gray.600" fontSize="sm">
                        AAAAAAAAAAAAAAAAAAAA
                    </Text>
                </VStack>
                <VStack align="stretch">
                    <Heading as="h1" size="lg">
                        AAAAAAAAAAAAAAAAAAAA
                    </Heading>
                    <Text color="gray.600" fontSize="sm">
                        AAAAAAAAAAAAAAAAAAAA
                    </Text>
                </VStack>

                <AccordionRoot multiple defaultValue={[]}>
                    <VStack align="stretch" gap={3}>
                        {ids.map((id) => (
                            <Card.Root key={id} overflow="hidden">
                                <Card.Body p={0}>
                                    <AccordionItem border="none" px={4} value={id}>
                                        <AccordionItemTrigger>aaaaaaa</AccordionItemTrigger>
                                        <AccordionItemContent pb={4} pt={0}>
                                            <VStack align="stretch" gap={2}>
                                                <Text color="gray.600" fontSize="sm">
                                                    AAAAAAAAAAAAAAAAAAAA
                                                </Text>
                                            </VStack>
                                            <Stack align="stretch" gap={2} mt={4} separator={<StackSeparator />}>
                                                <Box>aaa</Box>
                                                <Box>bbb</Box>
                                            </Stack>
                                        </AccordionItemContent>
                                    </AccordionItem>
                                </Card.Body>
                            </Card.Root>
                        ))}
                    </VStack>
                </AccordionRoot>
            </VStack>
        </Provider>
    );
};

export default Page;
