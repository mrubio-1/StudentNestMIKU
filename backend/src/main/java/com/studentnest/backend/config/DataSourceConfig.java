package com.studentnest.backend.config;

import com.zaxxer.hikari.HikariDataSource;
import java.net.URI;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import org.springframework.core.env.Environment;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataSourceConfig
{
    @Bean
    public HikariDataSource dataSource(Environment environment)
    {
        String renderDatabaseUrl = environment.getProperty("DATABASE_URL");

        if (renderDatabaseUrl != null && renderDatabaseUrl.startsWith("postgresql://"))
        {
            return renderPostgresDataSource(renderDatabaseUrl);
        }

        HikariDataSource dataSource = new HikariDataSource();
        dataSource.setJdbcUrl(environment.getProperty(
                "spring.datasource.url",
                "jdbc:h2:file:./data/studentnest;AUTO_SERVER=TRUE"
        ));
        dataSource.setUsername(environment.getProperty("spring.datasource.username", "sa"));
        dataSource.setPassword(environment.getProperty("spring.datasource.password", ""));
        dataSource.setDriverClassName(environment.getProperty(
                "spring.datasource.driver-class-name",
                "org.h2.Driver"
        ));

        return dataSource;
    }

    private HikariDataSource renderPostgresDataSource(String databaseUrl)
    {
        URI databaseUri = URI.create(databaseUrl);
        String[] userInfo = databaseUri.getUserInfo().split(":", 2);
        String jdbcUrl = "jdbc:postgresql://"
                + databaseUri.getHost()
                + ":"
                + databaseUri.getPort()
                + databaseUri.getPath();

        HikariDataSource dataSource = new HikariDataSource();
        dataSource.setJdbcUrl(jdbcUrl);
        dataSource.setUsername(decode(userInfo[0]));
        dataSource.setPassword(userInfo.length > 1 ? decode(userInfo[1]) : "");
        dataSource.setDriverClassName("org.postgresql.Driver");

        return dataSource;
    }

    private String decode(String value)
    {
        return URLDecoder.decode(value, StandardCharsets.UTF_8);
    }
}
