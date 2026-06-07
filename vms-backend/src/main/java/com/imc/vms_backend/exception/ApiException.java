package com.imc.vms_backend.exception;

public class ApiException extends RuntimeException {
    public ApiException(String message) {
        super(message);
    }
}
/* ApiException is extending RuntimeException.
which means APiException becomes a type of exception,
now jvm will recognize it
 */