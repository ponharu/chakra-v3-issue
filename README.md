# chakra-v3-issue

## Reproduction steps

1. `npm i`
2. Currently, the fix for [this issue](https://github.com/chakra-ui/ark/issues/3561) has not yet been reflected, so please change `node_modules/@ark-ui/react/dist/components/factory.js` as follows.
   ```js
   const withAsChild = (Component) => {
      const Comp = memo(
         forwardRef((props, ref) => {
            const { asChild, children, ...restProps } = props;
            if (!asChild) {
            return createElement(Component, { ...restProps, ref }, children);
            }
            if (!isValidElement(children)) { // moved up
            return null;
            }
            const onlyChild = Children.only(children);
   ```
2. `npm run dev`
3. Open http://localhost:3000
4. The following error is shown:
   ```
   Uncaught TypeError: can't access property "css", separator.props is undefined

   src/app/page.tsx (194:45) @ <anonymous>
     
      192 |          </Text>
      193 |      </VStack>
    > 194 |      <Stack align="stretch" gap={2} mt={4} separator={<StackSeparator />}>
          |      ^
      195 |          <Box></Box>
      196 |      </Stack>
      197 |  </AccordionItemContent>
   ```
5. If we change some contents a bit on `src/app/page.tsx`, the error goes away. I'm not sure why...
