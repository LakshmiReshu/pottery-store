package com.clayhouse.pottery_api;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record EnquiryRequest(
    @NotBlank String name,
    @NotBlank String phone,
    @Email String email,
    @NotBlank String message
) {
}