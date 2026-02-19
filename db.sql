use mamr-db;

Create table user(
    id serial primary key,
    name varchar(150) not null,
    lastname varchar(400) not null,
);

create table task(
    id serial primary key,
    name varchar(150),
    description varchar(500),
    priority tinyint(1),
    user_id integer references user(id)
);