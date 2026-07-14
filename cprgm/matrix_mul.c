#include<stdio.h>
int main()
{

    int arr1[2][2], arr2[2][2], product[2][2], i, j, k;
    for(i = 0; i < 2; i++)
    {
        for(j = 0; j < 2; j++)
        {
            printf("Enter element for arr1[%d][%d]: ", i, j);
            scanf("%d", &arr1[i][j]);
        }
    }
    for(i = 0; i < 2; i++)
    {
        for(j = 0; j < 2; j++)
        {
            printf("Enter element for arr2[%d][%d]: ", i, j);
            scanf("%d", &arr2[i][j]);
        }
    }

    // Step 1: i=0, condition true
    //     Step 1.1: j=0, condition true
    //         product[0][0] = 0
    //         Step 1.1.1: k=0, condition true
    //             product[0][0] = product[0][0] + arr1[0][0] * arr2[0][0]
    //         Step 1.1.2: k=1, condition true
    //             product[0][0] = product[0][0] + arr1[0][1] * arr2[1][0]
    for(i = 0; i < 2; i++)
    {
        for(j = 0; j < 2; j++)
        {
            product[i][j] = 0;
            for(k = 0; k < 2; k++)
            {
                product[i][j]= product[i][j] + arr1[i][k] * arr2[k][j];
            }
        }
    }
}