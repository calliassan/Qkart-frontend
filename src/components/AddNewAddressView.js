import { Button, Stack, TextField } from "@mui/material";

const AddNewAddressView = ({ address, setAddress, addAddress, cancel }) => (
  <Stack spacing={2} mt={2}>
    <TextField
      multiline
      minRows={3}
      value={address}
      onChange={(e) => setAddress(e.target.value)}
      placeholder="Enter your complete address"
    />
    <Stack direction="row" spacing={2}>
      <Button variant="contained" onClick={addAddress}>
        ADD
      </Button>
      <Button onClick={cancel}>CANCEL</Button>
    </Stack>
  </Stack>
);

export default AddNewAddressView;
