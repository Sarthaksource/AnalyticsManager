package org.example.controller;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import io.micrometer.core.instrument.Counter;
import io.micrometer.core.instrument.MeterRegistry;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
public class ConsumerController {

    private final ObjectMapper mapper = new ObjectMapper();

    private final Counter viewCounter;
    private final Counter enrollCounter;
    private final Counter purchaseCounter;

    public ConsumerController(MeterRegistry registry) {

        viewCounter = registry.counter("course_view_total");
        enrollCounter = registry.counter("course_enroll_click_total");
        purchaseCounter = registry.counter("course_purchase_total");
    }

    @KafkaListener(topics = "demo", groupId = "metrics-consumer-group")
    public void listen(String eventData) {

        try {

            JsonNode event = mapper.readTree(eventData);
            String type = event.get("eventType").asText();

            switch (type) {

                case "COURSE_VIEWED":
                    viewCounter.increment();
                    break;

                case "ENROLL_CLICKED":
                    enrollCounter.increment();
                    break;

                case "COURSE_PURCHASED":
                    purchaseCounter.increment();
                    break;
            }

            System.out.println("Processed event: " + eventData);

        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}