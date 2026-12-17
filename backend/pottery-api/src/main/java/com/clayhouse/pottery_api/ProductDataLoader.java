package com.clayhouse.pottery_api;

import java.math.BigDecimal;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class ProductDataLoader implements CommandLineRunner {

    private final ProductRepository productRepository;

    public ProductDataLoader(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @Override
    public void run(String... args) {
        if (productRepository.count() == 0) {
            productRepository.saveAll(List.of(
                new Product("Show Vase", "Hand-thrown stoneware", new BigDecimal("850.00"), "mug", "clay"),
                new Product("Everyday bowl", "Glazed in a soft sea green", new BigDecimal("1200.00"), "bowl", "sage"),
                new Product("Little bud vase", "Made for a single stem", new BigDecimal("950.00"), "vase", "sand")
            ));
        }
    }
}