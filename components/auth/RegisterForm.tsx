"use client";

import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { TextField, Stack, Paper, Typography } from "@mui/material";
import LoadingButton from "@mui/lab/LoadingButton";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs, { Dayjs } from "dayjs";

const schema = z.object({
  name: z.string().min(2, "Nome obrigatório"),
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "Mínimo 6 caracteres"),
  birthDate: z.any().refine((date) => date != null, {
    message: "Data de nascimento obrigatória",
  }),
});

type FormData = {
  name: string;
  email: string;
  password: string;
  birthDate: Dayjs | null;
};

export default function RegisterForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      birthDate: null,
    },
  });

  async function onSubmit(data: FormData) {
    console.log("Register:", {
      ...data,
      birthDate: data.birthDate?.format("YYYY-MM-DD"),
    });

    router.push("/dashboard");
  }

  return (
    <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
      <Typography variant="h5" mb={3} fontWeight={600}>
        Criar Conta
      </Typography>

      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Stack spacing={3}>
            <TextField
              label="Nome"
              fullWidth
              {...register("name")}
              error={!!errors.name}
              helperText={errors.name?.message}
            />

            <TextField
              label="Email"
              fullWidth
              {...register("email")}
              error={!!errors.email}
              helperText={errors.email?.message}
            />

            <TextField
              label="Senha"
              type="password"
              fullWidth
              {...register("password")}
              error={!!errors.password}
              helperText={errors.password?.message}
            />

            <Controller
              name="birthDate"
              control={control}
              render={({ field }) => (
                <DatePicker
                  label="Data de Nascimento"
                  value={field.value}
                  onChange={field.onChange}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      error: !!errors.birthDate,
                      helperText: errors.birthDate?.message,
                    },
                  }}
                />
              )}
            />

            <LoadingButton
              type="submit"
              variant="contained"
              loading={isSubmitting}
              size="large"
            >
              Criar conta
            </LoadingButton>
          </Stack>
        </form>
      </LocalizationProvider>
    </Paper>
  );
}
